import CONST from "#const/constants.json" with { "type": "json" };

import { SPLASH } from "#data/items/identifiers.js";
import { Creature } from "./creature.js";
import { Corpse } from "../items/corpse.js";
import { DAMAGE } from "../combat/damage.js";
import { DamageMap } from "../combat/damage-map.js";
import { MonsterBehaviour } from "./monster-behaviour.js";
import { EmotePacket } from "../network/protocol.js";

const Monster = function(id, data) {

  /*
   * Class Monster
   * Container for an attackable monster
   */

  // Inherit from creature
  Creature.call(this, data);

  // Maximum health and base speed are intrinsic monster stats
  this.healthMax = data.healthMax;
  this.speed = data.speed;

  // The monster identifier is the key the data is registered under and is not part of the data itself
  this.id = id;
  this.corpse = data.corpse;
  this.article = data.article;
  this.attack = data.attack ?? 0;
  this.fistFighting = data.fistFighting ?? 0;
  this.fluidType = data.fluidType ?? CONST.FLUID.BLOOD;
  this.defense = data.defense ?? 0;
  this.armor = data.armor ?? 0;
  this.meleePoison = data.meleePoison ?? false;
  this.maxSummons = data.maxSummons ?? 2;
  this.experience = data.experience ?? 0;
  this.loot = data.loot ?? [];
  this.showName = data.showName ?? true;
  this.canSeeInvisibility = data.canSeeInvisibility ?? false;
  this.ignoreBlockPathfind = data.ignoreBlockPathfind ?? false;
  this.pushCreatures = data.pushCreatures ?? false;
  this.pushable = data.isPushable ?? true;
  this.object = data.isObject ?? false;

  // Damage multipliers (immunities) per damage type as a map
  this.immunities = new Map(data.immunities ?? []);
  this.conditionImmunities = new Set(data.conditionImmunities ?? []);

  // State
  this.pushDestination = null;

  // Map for damage done to the creature
  this.damageMap = new DamageMap(this);

  // Container for the AI behaviour
  this.behaviourHandler = new MonsterBehaviour(this, data.behaviour);

}

Monster.prototype = Object.create(Creature.prototype);
Monster.prototype.constructor = Monster;

Monster.prototype.getMonsterId = function() {

  /*
   * Monster.getMonsterId
   * Returns the monster identifier
   */

  return this.id;

}

Monster.prototype.getShowName = function() {

  return this.showName;

}

Monster.prototype.isImmuneToCondition = function(id) {

  /*
   * Monster.isImmuneToCondition
   * Returns true when the species shrugs the condition off entirely
   */

  if(this.conditionImmunities.has(id)) {
    return true;
  }

  if(id === CONST.CONDITION.BURN && this.getImmunityModifier(DAMAGE.FIRE) === 0.0) {
    return true;
  }

  if(id === CONST.CONDITION.ENERGY && this.getImmunityModifier(DAMAGE.ENERGY) === 0.0) {
    return true;
  }

  if(id === CONST.CONDITION.POISON && this.getImmunityModifier(DAMAGE.POISON) === 0.0) {
    return true;
  }

  if(id === CONST.CONDITION.BLEED && this.getImmunityModifier(DAMAGE.PHYSICAL) === 0.0) {
    return true;
  }

  return false;

}

Monster.prototype.isPushable = function() {

  /*
   * Monster.isPushable
   * Returns whether the monster is light enough to be pushed around (heavy species are not)
   */

  return this.pushable;

}

Monster.prototype.isObject = function() {

  /*
   * Monster.isObject
   * Returns whether the monster is a fixed object (e.g., a flamethrower) that occupies its tile for items
   */

  return this.object;

}

Monster.prototype.setPushDestination = function(tile) {

  /*
   * Monster.setPushDestination
   * Sets the push destination of the monster
   */

  this.pushDestination = tile;

}

Monster.prototype.canPushCreature = function(creature) {

  /*
   * Monster.canPushCreature
   * Whether this monster shoves the other creature aside to claim its tile: only lighter monsters
   * that lack the flag yield, so players, NPCs and fellow pushers hold their ground
   */

  if(creature === this || !this.pushCreatures) {
    return false;
  }

  if(!(creature instanceof Monster) || creature.pushCreatures) {
    return false;
  }

  return creature.isPushable();

}

Monster.prototype.ownsSummon = function(creature) {

  /*
   * Monster.ownsSummon
   * Whether the creature is one of this monster's own summons
   */

  return creature.getOwner() === this;

}

Monster.prototype.canDisplace = function(creature) {

  /*
   * Monster.canDisplace
   * Whether this monster may shove the creature off its tile right now: a shovable lighter monster
   * or one of its own summons, but never one that is itself mid-step (that would double its move)
   */

  if(creature === this) {
    return false;
  }

  // The ownsSummon and canPushCreature checks first guarantee the creature is a monster
  if(!this.ownsSummon(creature) && !this.canPushCreature(creature)) {
    return false;
  }

  return !creature.isMoving();

}

Monster.prototype.lockMovement = function(frames) {

  /*
   * Monster.lockMovement
   * Prevents the monster from taking its own move action for a number of frames, e.g. after being
   * shoved aside by a stronger creature so it cannot immediately walk off again
   */

  this.behaviourHandler.lockMovement(frames);

}

Monster.prototype.isMoving = function() {

  /*
   * Monster.isMoving
   * Whether the monster is currently walking a step, i.e. its move action is on cooldown
   */

  return this.behaviourHandler.isMoving();

}

Monster.prototype.getAttack = function() {

  /*
   * Monster.getAttack
   * Rolls physical attack from the race Attack value and FistFighting skill
   */

  return this.rollCombatValue(this.fistFighting, this.attack);

}

Monster.prototype.getDefense = function() {

  /*
   * Monster.getDefense
   * Rolls defense from the race Defend value and FistFighting skill
   */

  return this.rollCombatValue(this.fistFighting, this.defense);

}

Monster.prototype.getArmor = function() {

  /*
   * Monster.getArmor
   * Rolls physical armor reduction from the race Armor value
   */

  return this.rollArmorValue(this.armor);

}

Monster.prototype.appliesMeleePoison = function() {

  /*
   * Monster.appliesMeleePoison
   * Returns true if a landed melee hit from this monster poisons its victim (e.g., a scorpion)
   */

  return this.meleePoison !== false && this.meleePoison !== 0;

}

Monster.prototype.getMeleePoisonTotal = function() {

  /*
   * Monster.getMeleePoisonTotal
   * Returns the total poison pool a melee hit inflicts: a numeric meleePoison sets it directly,
   * while a bare "true" keeps the default light poison
   */

  if(this.meleePoison === true) {
    return 5;
  }

  return this.meleePoison;

}

Monster.prototype.getMaxSummons = function() {

  /*
   * Monster.getMaxSummons
   * Returns how many summons this monster may keep alive at once (its .mon summon totals)
   */

  return this.maxSummons;

}

Monster.prototype.getImmunityModifier = function(type) {

  /*
   * Monster.getImmunityModifier
   * Returns the damage multiplier for a damage type (0 fully immune, 1 normal, 2 double damage). Defaults to 1.
   */

  // Does not exist
  if(!this.immunities.has(type)) {
    return 1.0;
  }

  return this.immunities.get(type);

}

Monster.prototype.getLookText = function() {

  /*
   * Monster.getLookText
   * Returns the text when looking at a craeture
   */

  let text = new Array();
  let article = this.getArticle();

  if(article !== null) {
    text.push(article);
  }

  // Add the name
  text.push(`${this.getName()}.`);

  return `You see ${text.join(" ")}`;

}

Monster.prototype.getArticle = function() {

  /*
   * Monster.getArticle
   * Returns the article of the monster from the prototype
   */

  return this.article;

}

Monster.prototype.getExperience = function() {

  /*
   * Monster.getExperience
   * Returns the experience after killing a creature
   */

  return this.experience;

}

Monster.prototype.getType = function() {

  /*
   * Monster.getType
   * Returns the type of the creature (monster)
   */

  return CONST.TYPES.MONSTER;

}

Monster.prototype.cleanup = function() {

  /*
   * Monster.cleanup
   * Call to clean up references from the monster so it can be garbage collected
   */

  // Clear remaining summons if any
  this.summonHandler.cleanup();
  
  // Clear conditions
  this.conditionHandler.clear();

  // And behaviour
  this.behaviourHandler.cleanup();

}

Monster.prototype.isTileOccupied = function(tile) {

  /*
   * Monster.isTileOccupied
   * Function evaluated for a tile whether it is occupied for the monster or not
   */

  if(tile === null) {
    return true;
  }

  let field = tile.getMagicField();

  // Magic field
  if(field !== null) {

    let type = field.getDamageType();

    if(!field.isHarmless() && (type === null || this.getImmunityModifier(type) !== 0)) {
      return true;
    }

  } else if(!this.ignoreBlockPathfind && tile.isBlockPathfind()) {
    return true;
  }

  if(tile.isBlockSolid()) {
    return true;
  }

  // Check items
  for(let item of tile.getItems()) {

    if(!item.isBlockSolid()) {
      continue;
    }

    // A unique moveable is never shoved aside, so it keeps blocking the tile
    if(this.ignoreBlockPathfind && item.isMoveable() && !item.hasUniqueId()) {
      continue;
    }

    return true;

  }

  // A creature the monster cannot get past blocks the tile; idle summons and pushable lighter
  // monsters do not, as it shoves them aside on arrival. A creature mid-step is left alone
  for(let creature of tile.getCreatures()) {

    if(creature === this) {
      continue;
    }

    if(!this.canDisplace(creature)) {
      return true;
    }

  }

  if(tile.isProtectionZone()) {
    return true;
  }

  // A tile whose unique answers stepping on or off it is a scripting trigger the monster must avoid
  if(tile.hasUniqueAction("enter") || tile.hasUniqueAction("exit")) {
    return true;
  }

  if(tile.hasDestination()) {
    return true;
  }

  return false;

}

Monster.prototype.decreaseHealth = function(source, damage) {

  /*
   * Monster.decreaseHealth
   * Decreases the health of the monster
   */

  // Monsters have a damage map that require updating
  this.damageMap.update(source, damage);

  // Delegate
  Creature.prototype.decreaseHealth.call(this, source, damage);

}

Monster.prototype.getCorpse = function() {

  /*
   * Monster.getCorpse
   * Returns the corpse identifier
   */

  return this.corpse;

}

Monster.prototype.addLoot = function(loot) {

  /*
   * Monster.addLoot
   * Appends extra loot entries to this monster only, copying off the shared species loot table so
   * the definition every other monster of the species reads is never mutated
   */

  this.loot = this.loot.concat(loot);

}

Monster.prototype.die = function() {

  /*
   * Monster.die
   * Called when the monster should die
   */

  // Make a corpse
  let corpse = gameServer.database.createThing(this.getCorpse());

  // Add loot to the corpse and schedule a decay event
  if(corpse instanceof Corpse) {
    corpse.addLoot(this.loot);
  }

  // Distribute the experience
  this.damageMap.distributeExperience();

  // Add corpse and a pool
  gameServer.world.addThing(this.getPosition(), corpse);
  gameServer.world.addSplash(SPLASH.POOL, this.getPosition(), this.getFluidType())
  gameServer.world.creatureHandler.removeCreatureFromWorld(this);

  // Inform subscribers of death (e.g., spawn)
  this.emit("death");

}

Monster.prototype.getTarget = function() {

  /*
   * Monster.getTarget
   * Returns the target of the monster
   */

  return this.behaviourHandler.getTarget();

}

Monster.prototype.think = function() {

  /*
   * Monster.think
   * Function called when a creature should think
   */

  // Defensive fallback for a creature loaded or changed to zero health outside setHealth
  if(this.isDead()) {
    return this.die();
  }

  // Otherwise act
  this.behaviourHandler.tick();

} 

Monster.prototype.getFluidType = function() {

  /*
   * Monster.getFluidType
   * Returns the fluid type of the monster
   */

  return this.fluidType;

}

Monster.prototype.getBloodType = function() {
  
  /*
   * Monster.getBloodType
   * Returns the magic effect for the blood of the monster based on its fluid type
   */

  switch(this.getFluidType()) {
    case CONST.FLUID.BLOOD: return CONST.EFFECT.MAGIC.DRAWBLOOD;
    case CONST.FLUID.SLIME: return CONST.EFFECT.MAGIC.HITBYPOISON;
    default: return CONST.EFFECT.MAGIC.HITAREA;
  }
  
}

export { Monster };
