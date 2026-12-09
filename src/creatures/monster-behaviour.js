import CONST from "#const/constants.json" with { "type": "json" };
import { Actions, ACTION } from "../core/actions.js";
import { Player } from "../player/player.js";
import { MonsterSpell } from "../combat/spell-monster.js";
import { MonsterVoice, VOICE_MODE } from "./monster-voice.js";
import { TargetHandler } from "../combat/target-handler.js";
import { Geometry } from "../core/geometry.js";
import { TargetStrategy, STRATEGY } from "./target-strategy.js";

const BEHAVIOUR = {
  "FRIENDLY": 0,
  "NEUTRAL": 1,
  "HOSTILE": 2,
  "FLEE": 3,
  "RANGED": 4
};

const MonsterBehaviour = function(monster, behaviour) {

  /*
   * Class MonsterBehaviour
   * Container for monster behaviour and choices: implements different types of monster behaviour
   */

  // Save a circular reference to the parent monster
  this.monster = monster;

  // Each monster may have a target
  this.targetHandler = new TargetHandler();
  this.attackInterval = behaviour.attackInterval ?? 40;
  this.fleeAtHealth = behaviour.fleeAtHealth ?? 0;
  this.originalBehaviourType = behaviour.type;

  // Managed for behaviour actions
  this.actions = new Actions(this);
  this.targetStrategy = new TargetStrategy(behaviour.targetStrategy);

  this.setBehaviour(behaviour);

}

MonsterBehaviour.prototype.setVoice = function(voice) {

  /*
   * MonsterBehaviour.setVoice
   * Sets voice behaviour for the creature
   */

  // Remove voice action
  if(voice === undefined || voice === null) {
    return this.actions.remove(ACTION.SPEAK);
  }

  // Set voice object
  this.voice = new MonsterVoice(voice);

  // Add action
  this.actions.add(ACTION.SPEAK, this.handleActionSpeak);

}

MonsterBehaviour.prototype.setSpells = function(spells) {

  /*
   * MonsterBehaviour.setSpells
   * Registers the spell actions of the monster from its configured spell definitions
   */

  // Monster has no spells defined
  if(spells === undefined) {
    return;
  }

  // Container for all the spell actions
  this.spellActions = new Actions(this);

  // Add wrapped spells
  for(let [ id, data ] of spells.entries()) {

    let wrappedSpell = this.wrapSpell(data, id);

    if(wrappedSpell === null) {
      continue;
    }

    this.spellActions.add(id, wrappedSpell);

  }

}

MonsterBehaviour.prototype.wrapSpell = function(data, id) {

  /*
   * MonsterBehaviour.wrapSpell
   * Wraps a spell in to a function that locks itself after casting
   */

  // The monster spell wraps the cast parameters (damage, cooldown, probability) of the universal spell
  let monsterSpell = new MonsterSpell(data);
  let spell = gameServer.database.getSpell(monsterSpell.getId());

  if(spell === null) {
    return null;
  }

  // Wrap it in a closure
  let spellWrapper = function() {

    let target = monsterSpell.isTargetSelf() ? this.monster : this.getTarget();

    if(target === null) {
      return;
    }

    // Drop the target if it is dead
    if(!gameServer.world.creatureHandler.isCreatureActive(target)) {
      return this.setTarget(null);
    }

    // Player entered protection zone
    if((target instanceof Player) && target.isInProtectionZone()) {
      return this.setTarget(null);
    }

    // Cast only when the target is in range, the effect can reach it, and the probability roll
    // succeeds, but commit to the cooldown either way (the monster "tried" to cast)
    if(monsterSpell.isInRange(this.monster, target) && gameServer.world.hasLineOfEffect(this.monster, target) && monsterSpell.roll()) {
      spell.cast(this.monster, target, monsterSpell.getSpellProperties());
    }

    return monsterSpell.getCooldown();

  }.bind(this);

  // Return the wrapped function
  return spellWrapper;

}

MonsterBehaviour.prototype.getMonster = function() {

  /*
   * MonsterBehaviour.getMonster
   * Monsters the parent monster of this behaviour
   */

  return this.monster;

}

MonsterBehaviour.prototype.cleanup = function() {

  /*
   * MonsterBehaviour.cleanup
   * Cleans up all scheduled actions and events 
   */

  this.setTarget(null);
  this.actions.cleanup();

  if(this.spellActions) {
    this.spellActions.cleanup();
  }

}

MonsterBehaviour.prototype.tick = function() {

  /*
   * MonsterBehaviour.tick
   * Sends a server tick to the behaviour handler and handles all configured actions
   */

  this.updateHealthBehaviour();
  this.actions.handleActions();

  // Spell actions when hostile too
  if(this.canCastSpells()) {
    this.spellActions.handleActions();
  }

}

MonsterBehaviour.prototype.updateHealthBehaviour = function() {

  /*
   * MonsterBehaviour.updateHealthBehaviour
   * Updates the behaviour of the monster based on its current health
   */

  // No flee health is configured or the monster is already fleeing
  if(this.fleeAtHealth === 0) {
    return;
  }

  // Above the configured flee percentage
  if(this.monster.getHealth() > this.fleeAtHealth) {
    if(this.isFlee()) {
      return this.setBehaviourType(this.originalBehaviourType);
    }
    return;
  }

  this.setBehaviourType(BEHAVIOUR.FLEE);

}

MonsterBehaviour.prototype.canCastSpells = function() {

  /*
   * MonsterBehaviour.canCastSpells
   * Returns true if the configured spells of the creature may be cast this tick
   */

  // The creature has no spells configured
  if(!this.spellActions) {
    return false;
  }

  // Ranged monsters are aggressive too: their spells are how they deal damage at a distance
  return this.isFlee() || this.isHostile() || this.isRanged();

}

MonsterBehaviour.prototype.isFlee = function() {

  /*
   * MonsterBehaviour.isFlee
   * Returns true if the monster attacks players on sight
   */

  return this.type === BEHAVIOUR.FLEE;

}

MonsterBehaviour.prototype.isHostile = function() {

  /*
   * MonsterBehaviour.isHostile
   * Returns true if the monster attacks players on sight
   */

  return this.type === BEHAVIOUR.HOSTILE;

}

MonsterBehaviour.prototype.isRanged = function() {

  /*
   * MonsterBehaviour.isRanged
   * Returns true if the monster keeps its distance and attacks through its spells
   */

  return this.type === BEHAVIOUR.RANGED;

}

MonsterBehaviour.prototype.isFriendly = function() {

  /*
   * MonsterBehaviour.isFriendly
   * Returns true if the monster is friendly and never attacks
   */

  return this.type === BEHAVIOUR.FRIENDLY;
  
}  

MonsterBehaviour.prototype.canReachTarget = function(target) {

  /*
   * MonsterBehaviour.canReachTarget
   * Returns true if the monster is besides the target or can path to a tile adjacent to it
   */

  if(this.monster.isBesidesThing(target)) {
    return true;
  }

  // A* pathfinding between creature and target (stop at an adjacent tile)
  let path = gameServer.world.findPath(
    this.monster,
    this.monster.getPosition(),
    target.getPosition(),
    1
  );

  return path.length > 0;

}

MonsterBehaviour.prototype.canEngageTarget = function(target) {

  /*
   * MonsterBehaviour.canEngageTarget
   * Whether a seen player is worth locking onto: reachable, or engageable from afar
   */

  return this.canReachTarget(target) || this.canEngageFromAfar(target);

}

MonsterBehaviour.prototype.canEngageFromAfar = function(target) {

  /*
   * MonsterBehaviour.canEngageFromAfar
   * Whether the monster can engage a target it cannot reach: a fleer anything it sees, a caster a clear line of sight
   */

  if(this.type === BEHAVIOUR.FLEE) {
    return true;
  }

  if(this.canCastSpells()) {
    return gameServer.world.hasLineOfSight(this.monster, target);
  }

  return false;

}

MonsterBehaviour.prototype.handleActionTarget = function() {

  /*
   * MonsterBehaviour.handleActionTarget
   * Handles targeting action of the monster that is done every once in a while
   */

  // Keep the current target only while it can still be engaged, else drop it for a reachable one
  if(this.hasTarget() && this.canEngageTarget(this.getTarget()) && !this.targetStrategy.shouldRetarget()) {
    return 20;
  }

  // Refresh the target and cool down for a fixed number of frames
  this.setTarget(this.findTarget());

  return 20;

}

MonsterBehaviour.prototype.handleActionSpeak = function() {

  /*
   * MonsterBehaviour.handleActionSpeak
   * Handles speaking action of the monster
   */

  // Say a random thing when the roll succeeds, but always cool down
  if(this.voice.roll()) {
    const line = this.voice.getRandomLine();

    switch(line.mode) {
      case VOICE_MODE.YELL:
        this.monster.speechHandler.internalCreatureYell(line.text, CONST.COLOR.ORANGE);
        break;
      case VOICE_MODE.WHISPER:
        this.monster.speechHandler.internalCreatureWhisper(line.text, CONST.COLOR.ORANGE);
        break;
      default:
        this.monster.speechHandler.internalCreatureSay(line.text, CONST.COLOR.ORANGE);
    }
  }

  return this.voice.getInterval();

}

MonsterBehaviour.prototype.handleActionAttack = function() {

  /*
   * MonsterBehaviour.handleActionAttack
   * Handles the attack action for a monster
   */

  let target = this.getTarget();

  // We do not have a target
  if(target === null) {
    return;
  }

  // Drop the target if it is dead
  if(!gameServer.world.creatureHandler.isCreatureActive(target)) {
    return this.setTarget(null);
  }

  if(target instanceof Player && target.isInProtectionZone()) {
    return this.setTarget(null);
  }

  // Target is offline or missing
  if(!this.monster.canSee(target.getPosition())) {
    return this.setTarget(null);
  }

  // A monster looks at what it is fighting, whether or not it can land a blow on it
  this.monster.faceThing(target);

  // Must be besides target to attack
  if(!this.monster.isBesidesThing(target)) {
    return;
  }

  gameServer.world.combatHandler.handlePhysicalCombat(this.monster, target);

  // Cool down the attack until next time
  return this.attackInterval;

}

MonsterBehaviour.prototype.handleActionMove = function() {
  
  /*
   * MonsterBehaviour.handleActionMove
   * Cooldown function that handles the creature movement
   */
  
  // Let the monster decide its next strategic move
  let tile = this.getNextMoveTile();

  // A queued push overrides that choice
  if(this.monster.pushDestination) {
    let pushTile = this.monster.pushDestination;
    this.monster.setPushDestination(null);
    if(this.monster.isBesidesThing(pushTile)) {
      tile = pushTile;
    }
  }

  // Invalid tile was returned: do nothing
  if(tile === null) {
    return 0;
  }

  // Measured before the move: the diagonal penalty depends on the current position
  let stepDuration = this.monster.getStepDuration(tile);

  // The tile left behind: shoved creatures are never sent back into it, so a push is never a swap
  let fromTile = gameServer.world.getTileFromWorldPosition(this.monster.getPosition());

  if(!gameServer.world.creatureHandler.moveCreature(this.monster, tile.getPosition())) {
    return 0;
  }

  // Push blocking items when enabled
  if(this.monster.ignoreBlockPathfind) {
    tile.pushItems();
  }

  // Clear the arrival tile: shove aside its own summons and any lighter creatures sharing it
  tile.pushCreatures(this.monster, fromTile);

  // Cool down for the step duration
  return stepDuration;

}

MonsterBehaviour.prototype.lockMovement = function(frames) {

  /*
   * MonsterBehaviour.lockMovement
   * Force-locks the move action so the creature cannot walk for a number of frames, even when it
   * was already free to move this tick (e.g. right after being shoved aside)
   */

  this.actions.forceLock(ACTION.MOVE, frames);

}

MonsterBehaviour.prototype.isMoving = function() {

  /*
   * MonsterBehaviour.isMoving
   * Whether the creature is mid-step: its move action is currently locked on cooldown
   */

  return this.actions.isLocked(ACTION.MOVE);

}

MonsterBehaviour.prototype.getTileTowardsTarget = function(targetPosition, distance = 1) {

  /*
   * MonsterBehaviour.getTileTowardsTarget
   * Call to the pathfinder to recover the next step to be set by the creature
   */

  // A* pathfinding between creature and target (stop at an adjacent tile)
  let path = gameServer.world.findPath(
    this.monster,
    this.monster.getPosition(),
    targetPosition,
    distance
  );

  if(path.length === 0) {
    return this.monster.getWanderTile();
  }

  return path.pop();

}

MonsterBehaviour.prototype.getTarget = function() {

  /*
   * MonsterBehaviour.getTarget
   * Returns the creature that the monster is currently targeting, or null when it left the world or became invisible
   */

  let target = this.targetHandler.getTarget();

  if(target === null) {
    return null;
  }

  if(!this.monster.canSeeInvisibility && target.hasCondition(CONST.CONDITION.INVISIBLE)) {
    this.setTarget(null);
    return null;
  }

  return target;

}

MonsterBehaviour.prototype.hasTarget = function() {

  /*
   * MonsterBehaviour.hasTarget
   * Returns true if the monster has a target
   */

  return this.getTarget() !== null;

}

MonsterBehaviour.prototype.setTarget = function(target) {

  /*
   * MonsterBehaviour.setTarget
   * Sets the target of the monster
   */

  this.targetHandler.setTarget(target);

}

MonsterBehaviour.prototype.fleeFrom = function(targetPosition) {

  /*
   * MonsterBehaviour.fleeFrom
   * Returns a tile that is fleeing from the target position
   */

  // First always check the cardinal directions
  let cardinalTile = this.findFleeTile(this.monster.getPosition().getCardinals(), targetPosition);
  if(cardinalTile !== null) {
    return cardinalTile;
  }

  // Try diagonals
  let diagonalTile = this.findFleeTile(this.monster.getPosition().getDiagonals(), targetPosition);
  if(diagonalTile !== null) {
    return diagonalTile;
  }

  // Otherwise wander
  return this.monster.getWanderTile();

}

MonsterBehaviour.prototype.findFleeTile = function(directions, targetPosition) {

  /*
   * MonsterBehaviour.findFleeTile
   * Returns the first available tile from the directions sorted by descending distance to the target
   */

  // Sort moves by descending distance from target
  directions.sort(function(a, b) {

    let distA = Geometry.hypot(a, targetPosition);
    let distB = Geometry.hypot(b, targetPosition);

    // Return descending distance minus small penalty for diagonals
    return distB - distA;

  });

  // Attempt each position in order
  for(let position of directions) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(!this.monster.isTileOccupied(tile)) {
      return tile;
    }

  }

  return null;

}

MonsterBehaviour.prototype.handleRangedMove = function(monsterPosition, targetPosition) {

  /*
   * MonsterBehaviour.handleRangedMove
   * Handles movement of creatures staying at range
   */

  let chebyshevDistance = Geometry.chebyshev(targetPosition, monsterPosition);
  let hasLineOfSight = gameServer.world.hasLineOfSight(this.monster, this.getTarget());

  // At maximum range: stand still and fire: do not move
  if(chebyshevDistance === 4) {
    if(hasLineOfSight) {
      return null;
    }
  }

  // Within maximum range attempt to flee
  if(chebyshevDistance < 4) {
    if(hasLineOfSight) {
      return this.fleeFrom(targetPosition);
    }
  }

  // Otherwise move towards the target
  let tile = this.getTileTowardsTarget(targetPosition);

  // Blocked then wander
  if(tile === null) {
    return this.monster.getWanderTile();
  }

  return tile;

}

MonsterBehaviour.prototype.getNextMoveTile = function() {

  /*
   * MonsterBehaviour.getNextMoveTile
   * Returns the next move action for the monster based on its behaviour
   */

  let target = this.getTarget();

  // With target move towards it using pathfinding
  if(target === null) {
    return this.monster.getWanderTile();
  }

  let targetPosition = target.getPosition();
  let monsterPosition = this.monster.getPosition();

  // If inside the target: step away
  if(monsterPosition.equals(targetPosition)) {
    return this.monster.getWanderTile();
  }

  // Ranged behaviour
  if(this.type === BEHAVIOUR.RANGED) {
    return this.handleRangedMove(monsterPosition, targetPosition);
  }

  // Flee behaviour
  if(this.type === BEHAVIOUR.FLEE) {
    return this.fleeFrom(targetPosition);
  }

  // If besides target sometimes move
  if(this.monster.isBesidesThing(target)) {
    if(Math.random() < 0.01) {
      return this.monster.getWanderTileAround(targetPosition);
    } else {
      return null;
    }
  }

  return this.getTileTowardsTarget(targetPosition);

}

MonsterBehaviour.prototype.handleActionShielding = function() {

  /*
   * MonsterBehaviour.handleActionShielding
   * Resets the availability of shielding for the player
   */

  this.monster.resetShielding(2);

  return 40;

}

MonsterBehaviour.prototype.setBehaviour = function(behaviour) {

  /*
   * MonsterBehaviour.setBehaviour
   * Sets the behavior
   */

  // Set spells and voice
  this.setSpells(behaviour.spells);
  this.setVoice(behaviour.voice);

  // Always add shielding actions
  this.actions.add(ACTION.SHIELDING, this.handleActionShielding);

  return this.setBehaviourType(behaviour.type);

}

MonsterBehaviour.prototype.setBehaviourType = function(type) {

  /*
   * MonsterBehaviour.setBehaviourType
   * Sets the behaviour type and updates its configured actions
   */

  this.type = type;

  // Remove actions configured by the previous behaviour
  this.actions.remove(ACTION.ATTACK);
  this.actions.remove(ACTION.MOVE);
  this.actions.remove(ACTION.TARGET);

  switch(this.type) {
    case BEHAVIOUR.FRIENDLY: return this.setFriendly();
    case BEHAVIOUR.NEUTRAL: return this.setNeutral();
    case BEHAVIOUR.HOSTILE: return this.setHostile();
    case BEHAVIOUR.FLEE: return this.setFlee();
    case BEHAVIOUR.RANGED: return this.setHostile();
    default: return this.setNeutral();
  }

}

MonsterBehaviour.prototype.addAttackAction = function() {

  /*
   * MonsterBehaviour.addMoveAction
   * Gives the monster the action it walks with, which a rooted species never gets
   */
  
  if(this.monster.getSpeed() === 0) {
    return;
  }

  this.actions.add(ACTION.ATTACK, this.handleActionAttack);

} 

MonsterBehaviour.prototype.addMoveAction = function() {

  /*
   * MonsterBehaviour.addMoveAction
   * Gives the monster the action it walks with, which a rooted species never gets
   */

  if(this.monster.getSpeed() === 0) {
    return;
  }

  this.actions.add(ACTION.MOVE, this.handleActionMove);

}

MonsterBehaviour.prototype.setFlee = function() {

  /*
   * MonsterBehaviour.setFlee
   * Sets the creature behaviour to fleeing
   */

  this.addMoveAction();
  this.actions.add(ACTION.TARGET, this.handleActionTarget);

}

MonsterBehaviour.prototype.setFriendly = function() {

  /*
   * MonsterBehaviour.setFriendly
   * Sets the state of the monster to friendly so that it never attacks
   */

  this.actions.add(ACTION.TARGET, this.handleActionTarget);
  this.addMoveAction();

  // Friendly creatures do not attack
  this.actions.remove(ACTION.ATTACK);

}

MonsterBehaviour.prototype.setNeutral = function() {

  /*
   * MonsterBehaviour.setNeutral
   * Sets the state of the monster to neutral so that it moves without a target
   */

  this.addMoveAction();

  // Neutral monsters do not require targets
  this.actions.remove(ACTION.ATTACK);
  this.actions.remove(ACTION.TARGET);

  // Neutral has no target
  this.setTarget(null);

}

MonsterBehaviour.prototype.setHostile = function() {

  /*
   * MonsterBehaviour.setHostile
   * The state of the monster is hostile
   */

  // Hostile monsters have everything
  this.addMoveAction();
  this.addAttackAction();
  this.actions.add(ACTION.TARGET, this.handleActionTarget);

}

MonsterBehaviour.prototype.findTarget = function() {

  /*
   * MonsterBehaviour.findTarget
   * Finds a player the monster can engage in its strategy order, reachable ones first, or nobody
   */

  // All chunks
  let chunks = gameServer.world.getSpectatingChunks(this.monster.getPosition());
  let players = new Array();

  for(let chunk of chunks) {

    for(let player of chunk.players) {

      // Ignore invisible players unless this species can see through invisibility
      if(!this.monster.canSeeInvisibility && player.hasCondition(CONST.CONDITION.INVISIBLE)) {
        continue;
      }

      // Avoid players in a protection zone
      if(player.isInProtectionZone()) {
        continue;
      }

      // If the monster cannot see the player it is not possible to target
      if(!this.monster.canSeeTargetable(player.getPosition())) {
        continue;
      }

      // Potential targets
      players.push(player)

    }

  }

  // Nobody in sight
  if(players.length === 0) {
    return null;
  }

  // Take the players in the order the rolled strategy prefers them
  let order = this.getTargetOrder(players);

  // Prefer a reachable target the monster can walk up beside, over one blocked off behind terrain
  for(let player of order) {
    if(this.canReachTarget(player)) {
      return player;
    }
  }

  // Only with none reachable fall back to the first it can engage from afar, never on an unreachable one
  for(let player of order) {
    if(this.canEngageFromAfar(player)) {
      return player;
    }
  }

  // Seen but none engageable: aim at nobody rather than freeze on an unreachable target
  return null;

}

MonsterBehaviour.prototype.getTargetOrder = function(players) {

  /*
   * MonsterBehaviour.getTargetOrder
   * Returns the order of players to target
   */

  // Get the strategy
  let strategy = this.targetStrategy.rollStrategy();

  // Target closest enemy
  if(strategy === STRATEGY.CLOSEST) {

    let monsterPosition = this.monster.getPosition();

    return players.sort(function(a, b) {

      let distA = Geometry.hypot(a.getPosition(), monsterPosition);
      let distB = Geometry.hypot(b.getPosition(), monsterPosition);

      return distA - distB;

    });

  }

  // Target lowest health
  if(strategy === STRATEGY.LOWEST) {

    return players.sort(function(a, b) {
      return a.getHealth() - b.getHealth();
    });

  }

  // Target most damage
  if(strategy === STRATEGY.DAMAGE) {
    return this.monster.damageMap.getAggroTarget(players);
  }

  // Random target
  if(strategy === STRATEGY.RANDOM) {
    return players.shuffle();
  }

  return players;

}

export { MonsterBehaviour, BEHAVIOUR };
