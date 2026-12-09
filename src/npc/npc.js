import CONST from "#const/constants.json" with { "type": "json" };
import { Creature } from "../creatures/creature.js";
import { NPCBehaviour, BEHAVIOUR } from "./npc-behaviour.js";
import { ConversationHandler } from "./npc-conversation-handler.js";
import { Sex } from "../player/sex.js";
import { TradeCatalog } from "./npc-trade-catalog.js";

const NPC = function(data, script) {

  /*
   * Class NPC
   * Container for non-playable characters that can be interacted with
   */

  // A NPC inherits from creature
  Creature.call(this, data);

  // Maximum health and base speed are intrinsic NPC stats
  this.healthMax = data.healthMax;
  this.speed = data.speed;

  // Spawn position to wander around
  this.spawnPosition = null;

  // The sex the source records for this character
  this.sex = Sex.fromName(data.sex);

  // Static catalog used by NPC scripts to resolve purchases and sales
  this.tradeCatalog = data.trade ? new TradeCatalog(data.trade) : null;

  // Independent handlers for conversation state and scheduled NPC behaviour
  this.conversationHandler = new ConversationHandler(this, data.conversation, script);
  this.behaviourHandler = new NPCBehaviour(this, data.behaviour);

}

// Inherit from creature
NPC.prototype = Object.create(Creature.prototype);
NPC.prototype.constructor = NPC;

NPC.prototype.getSex = function() {

  /*
   * NPC.getSex
   * Returns the sex of the NPC
   */

  return this.sex;

}

NPC.prototype.isAvailable = function() {

  /*
   * NPC.isAvailable
   * Returns true if the NPC is available for talking
   */

  return this.behaviourHandler.behaviour === BEHAVIOUR.WANDER;

}

NPC.prototype.isTileOccupied = function(tile) {

  /*
   * NPC.isTileOccupied
   * Function evaluated for a tile whether it is occupied for the NPC or not
   */

  // Invalid tile
  if(tile === null) {
    return true;
  }

  // Items flagged to block pathfinding keep the NPC out too
  if(tile.isBlockPathfind()) {
    return true;
  }

  // Blocked by an item or a character
  return tile.isOccupiedAny();

}

NPC.prototype.addCondition = function(condition) {

  /*
   * NPC.addCondition
   * NPCs are never affected by conditions: the fields they stand in, the splashes they walk over and
   * anything cast at them all leave them be, so the condition is dropped instead of applied
   */

}

NPC.prototype.getLookText = function() {

  /*
   * NPC.getLookText
   * Returns the string when the NPC is looked at
   */

  return `You see ${this.getName()}.`;

}

NPC.prototype.getType = function() {

  /*
   * NPC.getType
   * Returns the type of the creature (NPC)
   */

  return CONST.TYPES.NPC;

}

NPC.prototype.isPushable = function() {

  /*
   * NPC.isPushable
   * NPCs are fixtures of the world and can never be pushed around
   */

  return false;

}

NPC.prototype.cleanup = function() {

  /*
   * NPC.cleanup
   * Call to clean up references from the NPC so it can be garbage collected
   */

  // End any active conversation
  this.conversationHandler.cleanup();

  // And behaviour
  this.behaviourHandler.cleanup();

}

NPC.prototype.think = function() {

  /*
   * NPC.think
   * Delegates to the behaviour handler
   */

  // Call behaviour actions
  this.behaviourHandler.tick();

}

export { NPC };
