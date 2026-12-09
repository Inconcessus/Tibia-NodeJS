import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { ConditionManager } from "../combat/condition-handler.js";
import { SpeechHandler } from "./speech-handler.js"; 
import { SummonHandler } from "./summon-handler.js";
import { Geometry } from "../core/geometry.js";
import { Outfit } from "../player/outfit.js";
import { CreatureLight } from "./creature-light.js";
import { EventEmitter } from "../core/event-emitter.js";

import { CreaturePropertyPacket,
  CreatureForgetPacket,
  CreatureStatePacket,
  EmotePacket,
  OutfitPacket
} from "../network/protocol.js";

const Creature = function(data) {

  /*
   * Class Creature
   * Base container for all creatures (npc, monster, player)
   */

  // Inherits from event emitter
  EventEmitter.call(this);

  // Assign a unique identifier
  this.cid = this.generateUID();

  // All creatures start with no position
  this.position = null;

  // Shared properties by ALL creatures (npc, monsters, players)
  this.name = data.name;
  this.health = data.health;
  this.light = new CreatureLight(data.light);
  this.outfit = new Outfit(data.outfit);
  this.direction = CONST.DIRECTION.SOUTH;

  // All creatures have two shielding
  this.shielding = 2;
  this.shieldingMax = 2;

  // System handlers
  this.speechHandler = new SpeechHandler(this);
  this.conditionHandler = new ConditionManager(this, data.conditions);
  this.summonHandler = new SummonHandler(this);

}

// Set the prototype and constructor
Creature.prototype = Object.create(EventEmitter.prototype);
Creature.prototype.constructor = Creature;

// Zero is reserved
Creature.uid = 0x01;

Creature.prototype.generateUID = function() {

  /*
   * Creature.generateUID
   * Generates a sequential unique identifier
   */

  return Creature.uid++;

}

Creature.prototype.getShowName = function() {

  return true;

}

Creature.prototype.sendCancelMessage = function() {

  /*
   * Creature.sendCancelMessage
   * Ignores a cancel message because only players have a client to receive one
   */

}

Creature.prototype.getArticle = function() {

  /*
   * Creature.getArticle
   * Returns the article of a creature (overriden in Monster)
   */

  return null;

}

Creature.prototype.getRegeneration = function() {

  /*
   * Creature.getRegeneration
   * Returns nothing because only players regenerate at a rate that follows from their vocation
   */

  return null;

}

Creature.prototype.getLight = function() {

  /*
   * Creature.getLight
   * Returns the light class for the creature
   */

  return this.light.getValue();

}

Creature.prototype.setLight = function(level, color) {

  /*
   * Creature.setLight
   * Sets the light class for the creature
   */

  this.light = new CreatureLight({ level, color });

}

Creature.prototype.setSpawnPosition = function(position) {

  /*
   * Creature.setSpawnPosition
   * Sets the spawn position of the creature
   */

  this.spawnPosition = position;

}

Creature.prototype.yell = function(keyword, color = CONST.COLOR.YELLOW) {

  /*
   * Creature.yell
   * Yells a message to the game world
   */

  this.speechHandler.internalCreatureYell(keyword, color);

}

Creature.prototype.say = function(keyword, color = CONST.COLOR.YELLOW) {

  /*
   * Creature.say
   * Writes a message to the game world
   */

  this.speechHandler.internalCreatureSay(keyword, color);

}

Creature.prototype.removeCondition = function(cid) {

  /*
   * Creature.removeCondition
   * Removes a condition with an identifier from the creature
   */

  return this.conditionHandler.removeCondition(cid);

}

Creature.prototype.hasCondition = function(cid) {

  /*
   * Creature.hasCondition
   * Returns true if the creature has a condition with { cid }
   */

  return this.conditionHandler.hasCondition(cid);

}

Creature.prototype.rollCombatValue = function(skill, value) {

  /*
   * Creature.rollCombatValue
   * Rolls the original 7.7 attack and defense by every creature
   */

  // Skew distribution to center
  let roll = Math.floor((Math.random() + Math.random()) * 50);

  return Math.floor((5 * skill + 50) * value * roll / 10000);

}

Creature.prototype.rollArmorValue = function(armor) {

  /*
   * Creature.rollArmorValue
   * Rolls the original 7.7 physical armor reduction
   */

  if(armor <= 1) {
    return Math.max(0, armor);
  }

  let half = Math.floor(armor / 2);

  return half + Number.prototype.random(0, half - 1);

}

Creature.prototype.isImmuneToCondition = function(id) {

  /*
   * Creature.isImmuneToCondition
   * Returns true when a condition never takes hold: nothing shrugs anything off by default
   */

  return false;

}

Creature.prototype.addCondition = function(condition) {

  /*
   * Creature.addCondition
   * Adds a specific condition instance to the creature
   */

  // An immune creature takes none of the condition but still shows its effect, so the immunity reads as intentional
  if(this.isImmuneToCondition(condition.getId())) {
    return this.showConditionImmunity(condition);
  }

  this.conditionHandler.addCondition(condition);

}

Creature.prototype.showConditionImmunity = function(condition) {

  /*
   * Creature.showConditionImmunity
   * Flashes only the effect a shrugged-off condition would have shown, applying none of its damage or ticks
   */

  let effect = condition.getEffect();

  if(effect === null) {
    return;
  }

  gameServer.world.sendMagicEffect(this.getPosition(), effect);

}

Creature.prototype.getDirection = function() {

  /*
   * Creature.getDirection
   * Returns the face direction of the creature
   */

  return this.direction;

}

Creature.prototype.isFacingAwayFrom = function(position) {

  /*
   * Creature.isFacingAwayFrom
   * Returns true when the position lies behind the creature: in the rear arc, past the line it faces across
   */

  let self = this.getPosition();
  let front = self.getPositionFromDirection(this.getDirection());

  // The rear arc is where the step toward the position runs against the facing step: a negative projection
  return (front.x - self.x) * (position.x - self.x) + (front.y - self.y) * (position.y - self.y) < 0;

}

Creature.prototype.decreaseHealth = function(source, value) {

  /*
   * Creature.decreaseHealth
   * Decreases the player health by a certain { value }
   */

  this.increaseHealth(source, -value);

}

Creature.prototype.decreaseShielding = function() {

  /*
   * Creature.decreaseShielding
   * Decrease shielding by one
   */

  this.shielding = (this.shielding - 1).clamp(0, this.shieldingMax);

}

Creature.prototype.resetShielding = function() {

  /*
   * Creature.resetShielding
   * Resets the availability of shielding
   */

  this.shielding = this.shieldingMax;

}

Creature.prototype.hasShielding = function() {

  /*
   * Creature.hasShielding
   * Returns true if the player has shielding available
   */

  return this.shielding > 0;

}

Creature.prototype.getWanderTileAround = function(position) {

  /*
   * Creature.getWanderTileAround
   * Gets a random tile walking areound another position
   */

  // Possible positions
  let positions = position.getPositionsAdjacentTo(this.getPosition()) 

  if(positions === null) {
    return null;
  }

  return gameServer.world.getTileFromWorldPosition(positions.popRandom());

}

Creature.prototype.getWanderTile = function() {

  /*
   * Creature.getWanderTile
   * Returns a random wandering position around current position
   */

  // Get all cardinal directions
  let positions = this.getPosition().getCardinals();

  // Try them all in random order
  while(positions.length > 0) {
    
    let tile = gameServer.world.getTileFromWorldPosition(positions.popRandom());

    if(!this.isTileOccupied(tile)) {
      return tile;
    }

  }

  return null;

}

Creature.prototype.increaseHealth = function(source, value) {

  /*
   * Creature.increaseHealth
   * Increases the health of a creature (may be negative)
   */

  this.setHealth(this.getHealth() + value, source);

}

Creature.prototype.getId = function() {

  /*
   * Creature.getId
   * Returns the unique creature identifier
   */

  return this.cid;

}

Creature.prototype.getMaxSummons = function() {

  /*
   * Creature.getMaxSummons
   * How many summons a creature may keep at once; monsters override this with their own limit
   */

  return 2;

}

Creature.prototype.getBaseSpeed = function() {

  /*
   * Creature.getBaseSpeed
   * Returns the speed before conditions
   */

  return this.speed;

}

Creature.prototype.getSpeed = function() {

  /*
   * Creature.getSpeed
   * Returns the speed of the creature
   */

  let speed = this.speed;

  if(speed === 0) {
    return 0;
  }

  // Apply paralyze: strip an absolute amount, floored at 40 but never raised above the creature's own base speed
  if(this.conditionHandler.hasCondition(CONST.CONDITION.PARALYZED)) {
    speed = Math.min(speed, Math.max(40, speed - this.conditionHandler.getCondition(CONST.CONDITION.PARALYZED).getProperty("strength", 0)));
  }

  // Apply haste
  if(this.conditionHandler.hasCondition(CONST.CONDITION.HASTE)) {
    speed = speed + this.conditionHandler.getCondition(CONST.CONDITION.HASTE).getProperty("strength", 0);
  }

  return Math.max(0, speed);

}

Creature.prototype.getName = function() {

  /*
   * Creature.getName
   * Returns the name of the creature
   */

  return this.name;

}

Creature.prototype.setPosition = function(position) {

  /*
   * Creature.setPosition
   * Sets the position of the creature
   */

  this.position = position;
  
}   
  
Creature.prototype.setDirection = function(value) {

  /*
   * Creature.setDirection
   * Sets the facing direction of the creature
   */

  // Valid values are CONST.DIRECTION (0 to 4)
  if(value < 0 || value > 3) {
    return;
  }

  // Already looking that way: the spectators have nothing to be told
  if(value === this.direction) {
    return;
  }

  this.direction = value;
  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.DIRECTION, value));
  
}

Creature.prototype.isFullHealth = function() {

  /*
   * Creature.isFullHealth
   * Returns true if the creature is at its maximum health
   */

  return this.getHealth() === this.getHealthMax();

}

Creature.prototype.isFullMana = function() {

  /*
   * Creature.isFullMana
   * Returns true if the creature is at its maximum mana
   */

  return this.getMana() === this.getManaMax();

}

Creature.prototype.getHealth = function() {

  /*
   * Creature.getHealth
   * Returns the health of the creature
   */

  return this.health;

}

Creature.prototype.isDead = function() {

  /*
   * Creature.isDead
   * Returns whether the creature has reached zero health
   */

  return this.getHealth() === 0;

}

Creature.prototype.getHealthMax = function() {

  /*
   * Creature.getHealthMax
   * Returns the maximum health of the creature
   */

  return this.healthMax;

}

Creature.prototype.setHealth = function(value, source = null) {

  /*
   * Creature.setHealth
   * Sets the health value of the creature: { source } is whoever caused the change and is carried
   */

  // Don't die twice
  if(this.isDead()) {
    return;
  }

  this.health = value.clamp(0, this.getHealthMax());
  this.informSpectators(new CreaturePropertyPacket(this.getId(), CONST.PROPERTY.HEALTH, this.getHealth()));

  // Finalize death at the exact health transition instead of waiting for the creature to think
  if(this.isDead()) {
    return this.die(source);
  }

}

Creature.prototype.faceThing = function(thing) {

  /*
   * Creature.faceThing
   * Updates the face direction to face a thing
   */

  if(thing === null) {
    return;
  }

  this.facePosition(thing.getPosition());

}

Creature.prototype.facePosition = function(position) {

  /*
   * Creature.facePosition
   * Faces a particular creature by updating the look direction
   */

  // Stop if same otherwise weird behaviour
  if(position.equals(this.getPosition())) {
    return;
  }

  // Turn to face the focus
  this.setDirection(this.getPosition().getFacingDirection(position));

}

Creature.prototype.getStepDuration = function(tile) {

  /*
   * Creature.getStepDuration
   * Returns the number of frames to lock when walking a tile at 50MS per tick (https://tibia.fandom.com/wiki/Speed_Breakpoints)
   */
  
  // Constants
  let A = 857.36;
  let B = 261.29;
  let C = -4795.009;

  // Logarithm of speed with some constants (never less than 1)
  let calculatedStepSpeed = Math.max(1, Math.floor(A * Math.log(0.5 * this.getSpeed() + B) + C));
  
  // If diagonal half it
  if(Geometry.isDiagonal(this.getPosition(), tile.getPosition())) {
    calculatedStepSpeed *= 0.5;
  }

  return Math.ceil(Math.floor(1E3 * tile.getFriction() / calculatedStepSpeed) / CONFIG.SERVER.MS_TICK_INTERVAL);

}

Creature.prototype.getBloodType = function() {

  /*
   * Creature.getBloodType
   * Returns the default blood type
   */

  return CONST.EFFECT.MAGIC.DRAWBLOOD;

}

Creature.prototype.getFluidType = function() {

  /*
   * Creature.getFluidType
   * Returns the fluid type of a creature
   */

  return CONST.FLUID.BLOOD;

}

Creature.prototype.setOutfit = function(outfit) {

  /*
   * Creature.setOutfit
   * Changes the outfit of the creature
   */

  if(outfit === null) {
    return;
  }

  // Check whether the outfit is in fact valid
  if(!outfit.isValid()) {
    return;
  }

  this.outfit = outfit;
  this.informSpectators(new OutfitPacket(this.getId(), this.getOutfit()));

}

Creature.prototype.getPosition = function() {

  /*
   * Creature.getPosition
   * Returns the position of the creature
   */

  return this.position;

}

Creature.prototype.canSee = function(position) {

  /*
   * Creature.canSee
   * Returns whether a creature can see another creature with range x = 9, y = 7
   */

  return Geometry.isVisible(this.getPosition(), position, 9, 7);

}

Creature.prototype.canSeeTargetable = function(position) {

  /*
   * Creature.canSeeTargetable
   * Returns whether a creature can see another creature with range x = 9, y = 7
   */

  return Geometry.isVisible(this.getPosition(), position, 10, 8);

}

Creature.prototype.canSeeProjected = function(position) {

  /*
   * Creature.canSeeProjected
   * Returns whether a position on any floor falls within the creature's projected viewport (what the client draws)
   */

  return Geometry.isVisibleProjected(this.getPosition(), position, 9, 7);

}

Creature.prototype.isWithinRangeOf = function(creature, range) {

  /*
   * Creature.isWithinRangeOf
   * Returns true is a creature is in range of another creature
   */

  return this.position.isWithinRangeOf(creature.getPosition(), range);

}

Creature.prototype.canSeeThingProjected = function(thing) {

  /*
   * Creature.canSeeThingProjected
   * Returns true when the thing lies within the creature's projected viewport, on its floor or another
   */

  let position = thing.getPosition();

  if(position === null) {
    return false;
  }

  return this.canSeeProjected(position);

}

Creature.prototype.isBesidesThing = function(thing) {

  /*
   * Creature.isBesidesThing
   * Returns true when a creature is besides another thing
   */

  return this.position.besides(thing.getPosition());

}

Creature.prototype.isPushable = function() {

  /*
   * Creature.isPushable
   * Returns whether the creature can be pushed to another tile: players are always pushable and
   * monsters override this with a per-species flag (heavy monsters dig in)
   */

  return true;

}

Creature.prototype.isObject = function() {

  /*
   * Creature.isObject
   * Returns whether the creature is a fixed object that occupies its tile for items: only some monsters are
   */

  return false;

}

Creature.prototype.getOwner = function() {

  /*
   * Creature.getOwner
   * Returns the creature this one belongs to: only summons have an owner, everything else stands alone
   */

  return null;

}

Creature.prototype.getConditions = function() {

  /*
   * Creature.getConditions
   * Returns the conditions of the creature
   */

  return Array.from(this.conditionHandler.conditions.keys());

}

Creature.prototype.getOutfit = function() {

  /*
   * Creature.getOutfit
   * Returns the outfit of the creature
   */

  // May be under an illusion condition
  if(this.conditionHandler.hasCondition(CONST.CONDITION.ILLUSION)) {
    return new Outfit(this.conditionHandler.getConditionProperties(CONST.CONDITION.ILLUSION).get("outfit"));
  }

  return this.outfit;

}

Creature.prototype.informSpectators = function(packet) {

  /*
   * Creature.informSpectators
   * Convenience: broadcasts a packet to all spectators: delegates to the sector class
   */

  gameServer.world.informSpectatorsPosition(this.getPosition(), packet);

}

Creature.prototype.cleanup = function() {

  /*
   * Creature.cleanup
   * Placeholder for the cleanup that subclasses do when the creature is removed from the world
   */

}

Creature.prototype.die = function(source = null) {

  /*
   * Creature.die
   * Default death handler for creature types without a specialized corpse or disconnect flow (players)
   */

  gameServer.world.creatureHandler.removeCreatureFromWorld(this);

}

Creature.prototype.informSpectatorsFloor = function(packet) {

  /*
   * Creature.informSpectatorsFloor
   * Convenience: broadcasts a packet to all spectators on the same floor as the creature
   */

  gameServer.world.informSpectatorsPositionFloor(this.getPosition(), packet);

}

Creature.prototype.informSpectatorsBesides = function(packet) {

  /*
   * Creature.informSpectatorsBesides
   * Convenience: broadcasts a packet only to spectators standing besides the creature (whisper range)
   */

  gameServer.world.informSpectatorsPositionBesides(this.getPosition(), packet);

}

Creature.prototype.getFluidColor = function() {

  switch(this.getFluidType()) {
    case CONST.FLUID.BLOOD: return CONST.COLOR.RED;
    case CONST.FLUID.SLIME: return CONST.COLOR.LIGHTGREEN;
    default: return CONST.COLOR.RED;
  }

}

Creature.prototype.addExperience = function(value) {

  /*
   * Monster.addExperience
   * Adds experience to the monster
   */

  // Only spectators on this floor see the floating number, never through the floor
  this.informSpectatorsFloor(new EmotePacket(this, String(value), CONST.COLOR.WHITE));

}

export { Creature };
