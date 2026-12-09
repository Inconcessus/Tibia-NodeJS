import CONST from "#const/constants.json" with { "type": "json" };

import { Actions, ACTION } from "../core/actions.js";
import { Geometry } from "../core/geometry.js";

const BEHAVIOUR = {
  WANDER: 0,
  CONVERSATION: 1
};

const NPCBehaviour = function(npc, behaviour) {

  /*
   * Class NPCBehaviour
   * Code to handle the behavior of the NPC
   */

  this.npc = npc;
  this.wanderRange = behaviour.wanderRange;
  this.voices = behaviour.voices;
  this.voiceTime = behaviour.voiceTime;

  // All creatures have action functions that can be added: these are executed whenever available
  this.actions = new Actions(this);

  // Start as wanderer
  this.setBehaviour(BEHAVIOUR.WANDER);

}

NPCBehaviour.prototype.setBehaviour = function(behaviour) {

  /*
   * NPCBehaviour.setBehaviour
   * Sets the behaviour of the NPC
   */

  this.behaviour = behaviour;

  if(this.behaviour === BEHAVIOUR.WANDER) {
    this.actions.add(ACTION.MOVE, this.handleActionWander);
    this.actions.add(ACTION.SPEAK, this.handleActionSpeak);
    this.actions.lock(ACTION.SPEAK, 50);
    this.actions.lock(ACTION.MOVE, 50);
    this.actions.remove(ACTION.TARGET);
  } else if(behaviour === BEHAVIOUR.CONVERSATION) {
    this.actions.add(ACTION.TARGET, this.handleActionFocus);
    this.actions.remove(ACTION.MOVE);
    this.actions.remove(ACTION.SPEAK);
  }

  // Walking is not required
  if(this.npc.getSpeed() === 0) {
    this.actions.remove(ACTION.MOVE);
  }

  // No voices
  if(!this.voices) {
    this.actions.remove(ACTION.SPEAK);
  }

}

NPCBehaviour.prototype.handleActionFocus = function() {

  /*
   * NPCBehaviour.handleActionFocus
   * Checks whether the focus of the NPC is still present
   */

  this.npc.conversationHandler.checkFocus();

  // Check the focus again soon
  return 20;

}

NPCBehaviour.prototype.getWanderTile = function() {

  /*
   * NPCBehaviour.getWanderTile
   * Returns a random wandering position around current position
   */

  // Get all cardinal directions
  let positions = this.npc.getPosition().getCardinals();

  // Try them all in random order
  while(positions.length > 0) {

    let position = positions.popRandom();

    // Wander ranges are inclusive: zero keeps the NPC on its spawn tile, one permits one tile, and so on
    if(!position.isSameFloor(this.npc.spawnPosition) || Geometry.hypot(position, this.npc.spawnPosition) > this.wanderRange) {
      continue;
    }

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(!this.npc.isTileOccupied(tile)) {
      return tile;
    }

  }

  return null;

}

NPCBehaviour.prototype.handleActionWander = function() {
  
  /*
   * NPCBehaviour.handleActionWander
   * Cooldown function that handles the NPC movement
   */
  
  // Let the creature decide its next strategic move
  let tile = this.getWanderTile();
  
  if(tile === null) {
    return;
  }

  // Pause-walk: cool down for twice the step duration
  let lockDuration = 2 * this.npc.getStepDuration(tile);

  // Delegate to move the creature
  gameServer.world.creatureHandler.moveCreature(this.npc, tile.getPosition());

  return lockDuration;

}

NPCBehaviour.prototype.handleActionSpeak = function() {

  /*
   * NPCBehaviour.handleActionSpeak
   * Handles speaking action of the monster
   */

  // Say a random thing
  this.npc.speechHandler.internalCreatureSay(this.voices.random(), CONST.COLOR.YELLOW);

  // Cool down for the voice interval
  return this.voiceTime;

}

NPCBehaviour.prototype.cleanup = function() {

  /*
   * NPCBehaviour.cleanup
   * Cancels the remaining scheduled action cooldowns
   */

  this.actions.cleanup();

}

NPCBehaviour.prototype.tick = function() {

  /*
   * NPCBehaviour.tick
   * Delegates to the action handler
   */

  this.actions.handleActions();

}

export { NPCBehaviour, BEHAVIOUR };
