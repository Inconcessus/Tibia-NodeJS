import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { Actions, ACTION } from "../core/actions.js";
import { Area } from "../world/area.js";
import { Condition } from "../combat/condition.js";
import { Damage, DAMAGE } from "../combat/damage.js";
import { Geometry } from "../core/geometry.js";
import { Player } from "./player.js";
import { TargetHandler } from "../combat/target-handler.js";
import { TargetPacket } from "../network/protocol.js";
import { Weapon } from "../items/weapon.js";
import { DistanceWeapon } from "../items/weapon-distance.js";
import { Wand } from "../items/wand.js";

// What a single wand shot draws from the caster
const WAND_MANA_COST = 5;

const ActionHandler = function(player) {

  /*
   * Class ActionHandler
   * Wrapper for player action handlers
   */

  this.player = player;

  // What the player attacks, kept by identifier
  this.attackTarget = new TargetHandler();

  // These actions are checked for availability every tick
  this.actions = new Actions(this);
  this.actions.add(ACTION.SHIELDING, this.handleActionShielding);

}

ActionHandler.prototype.setTarget = function(target) {

  /*
   * ActionHandler.setTarget
   * Sets the current target of the player and informs the client, registering the attack action only while there is a target
   */

  // Skip if same
  if(this.attackTarget.isTarget(target)) {
    return this.player.write(new TargetPacket(target));
  }

  this.attackTarget.setTarget(target);

  // Enable the attack action while targeting, disable it when the target is cleared
  if(target === null) {
    this.actions.remove(ACTION.ATTACK);
  } else {
    this.actions.add(ACTION.ATTACK, this.handleActionAttack);
  }

  // Inform
  this.player.write(new TargetPacket(target));

}

ActionHandler.prototype.tick = function() {

  /*
   * ActionHandler.tick
   * Callback fired every tick 
   */

  return this.actions.handleActions();

}

ActionHandler.prototype.hasTarget = function() {

  /*
   * ActionHandler.hasTarget
   * Returns true if the player has a target
   */

  return this.attackTarget.hasTarget();

}

ActionHandler.prototype.canSeeTarget = function(target) {

  /*
   * ActionHandler.canSeeTarget
   * Returns true if the player can see the creature
   */

  let playerPosition = this.player.getPosition();
  let targetPosition = target.getPosition();

  // Must be on the same floor
  if(!playerPosition.isSameFloor(targetPosition)) {
    return false;
  }

  return this.player.canSee(targetPosition);

}

ActionHandler.prototype.cleanup = function() {

  /*
   * ActionHandler.cleanup
   * Delegates to the actions to clean up remaining actions
   */

  this.actions.cleanup();

}

ActionHandler.prototype.handleActionShielding = function() {

  /*
   * ActionHandler.handleActionShielding
   * Resets the availability of shielding for the player
   */

  // Reset it back to the start
  this.player.resetShielding(2);

  // Cool down until the next attack interval
  return this.player.getAttackInterval();

}

ActionHandler.prototype.getTarget = function() {

  /*
   * ActionHandler.getTarget
   * Returns the current target of the player, or null when it left the world
   */

  return this.attackTarget.getTarget();

}

ActionHandler.prototype.handleActionAttack = function() {
  
  /*
   * ActionHandler.handleActionAttack
   * The attack action, registered only while the player has a target
   */

  let target = this.getTarget();

  // Drop the target if it is dead or otherwise left the world
  if(target === null) {
    return this.setTarget(null);
  }

  // Drop the target if it cannot be seen
  if(!this.canSeeTarget(target)) {
    return this.setTarget(null);
  }

  // Drop invisible creatures
  if(target.hasCondition(CONST.CONDITION.INVISIBLE)) {
    return this.setTarget(null);
  }

  // Get the weapon
  let weapon = this.player.equipment.getWeapon();

  // Map to the correct fighting type
  if(weapon === null) {
    return this.handleFistCombat(target);
  } else if(weapon instanceof Wand) {
    return this.handleWandCombat(target, weapon);
  } else if(weapon instanceof DistanceWeapon) {
    return this.handleDistanceCombat(target, weapon);
  } else if(weapon instanceof Weapon) {
    return this.handleMeleeCombat(target, weapon);
  }

}

ActionHandler.prototype.handleDistanceCombat = function(target, weapon) {

  /*
   * ActionHandler.handleDistanceCombat
   * Handler for distance fighting and ammunition consumption
   */

  // Confirm player can see the creature for distance fighting
  if(!gameServer.world.hasLineOfSight(this.player, target)) {
    return;
  }

  if(!this.player.isWithinRangeOf(target, weapon.getRange())) {
    return;
  }

  // A shot that may not be fired costs no ammunition
  if(!gameServer.world.combatHandler.canHarm(this.player, target)) {
    return;
  }

  // Set ammunition to weapon: e.g., small stones
  let ammunition = weapon;

  // If weapon with ammunition: overwrite with the ammunition
  if(weapon.requiresAmmunition()) {

    ammunition = this.player.equipment.getAmmunition();

    if(ammunition === null) {
      return;
    }

    // The types do not match
    if(!weapon.isRequiredAmmunition(ammunition)) {
      return;
    }

  }

  let shootType = ammunition.getShootType();
  let hit = Math.roll(this.getDistanceHitChance(target, ammunition));
  let impact = hit ? target : this.getDistanceMissTarget(target);

  // Consume the ammunition and send the projectile to its actual landing position
  ammunition.consume(1);
  gameServer.world.sendDistanceEffect(
    this.player.getPosition(),
    impact.getPosition(),
    shootType
  );

  // Every shot is a combat try, hit or miss: it trains distance only while a recent blood hit keeps the window open
  if(this.player.skills.spendCombatTry()) {
    this.player.skills.add(weapon.getWeaponType(), 1 * CONFIG.WORLD.SKILL_RATE);
  }

  // Burst arrows explode even when they land beside their intended target
  if(shootType === CONST.EFFECT.PROJECTILE.BURSTARROW) {
    return this.handleBurstArrowCombat(impact, weapon);
  }

  // A spent projectile drops onto the tile it struck unless it breaks
  if(!Math.roll(ammunition.getBreakChance())) {
    gameServer.world.createThing(impact.getPosition(), ammunition.getId(), 1);
  }

  if(!hit) {
    gameServer.world.sendMagicEffect(impact.getPosition(), CONST.EFFECT.MAGIC.BLOCKHIT);
    return this.player.getAttackInterval();
  }

  // A landed distance attack deals full weapon damage, bypassing shield and weapon defense
  gameServer.world.combatHandler.handleDistanceCombat(this.player, target, this.player.getAttack());

  // A poison arrow leaves a poison pool in whatever it strikes
  if(shootType === CONST.EFFECT.PROJECTILE.POISONARROW) {
    gameServer.world.combatHandler.applyCondition(this.player, target, new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": 50 }));
  }

  return this.player.getAttackInterval();

}

ActionHandler.prototype.getDistanceHitChance = function(target, ammunition) {

  /*
   * ActionHandler.getDistanceHitChance
   * Returns distance accuracy from the projectile, distance skill, and range to the target
   */

  let distance = Geometry.chebyshev(this.player.getPosition(), target.getPosition());
  let distanceModifier = distance === 1 ? 5 : distance;
  let skill = this.player.getDistanceLevel();
  let skillModified = this.player.equipment.getSkillModifier(CONST.SKILLS.DISTANCE);
  let skillChance = Math.min(1, (skill + skillModified) / (15 * distanceModifier));

  return ammunition.getHitChance() * skillChance;

}

ActionHandler.prototype.getDistanceMissTarget = function(target) {

  /*
   * ActionHandler.getDistanceMissTarget
   * Returns a reachable tile in the square around a missed distance target
   */

  // Always drop when next to (training)
  if(this.player.isBesidesThing(target)) {
    return target;
  }

  let positions = gameServer.world.getAffectedArea(this.player, target, Area.cross, 2);
  let position = positions.random();

  // Nowhere to scatter to: the shot lands on the target itself
  if(position === null) {
    position = target.getPosition();
  }

  let tile = gameServer.world.getTileFromWorldPosition(position);

  if(tile === null) {
    return target;
  }

  return tile;

}

ActionHandler.prototype.handleBurstArrowCombat = function(target, weapon) {

  /*
   * ActionHandler.handleBurstArrowCombat
   * Explodes a burst arrow around its target and applies the rolled physical damage to targets
   */

  let damage = new Damage(this.player.spellbook.getMagicAmount([ 0, 0.6 ]), DAMAGE.PHYSICAL);

  for(let position of gameServer.world.getHarmfulArea(this.player, target, Area.square, 1)) {
    gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.EXPLOSIONHIT);
    gameServer.world.combatHandler.handlePositionDamage(this.player, position, damage);
  }

  // Cool down for the attack interval
  return this.player.getAttackInterval();

}

ActionHandler.prototype.handleFistCombat = function(target) {

  /*
   * ActionHandler.handleFistCombat
   * Attacks the target with fists when the player is besides it
   */

  // Must be besides the target
  if(!this.player.isBesidesThing(target)) {
    return;
  }

  return this.confirmActionAttack(target, CONST.SKILLS.FIST);

}

ActionHandler.prototype.handleMeleeCombat = function(target, weapon) {

  /*
   * ActionHandler.handleMeleeCombat
   * Attacks the target with the equipped weapon when the player is besides it
   */

  // Must be besides the target
  if(!this.player.isBesidesThing(target)) {
    return;
  }

  let interval = this.confirmActionAttack(target, weapon.getWeaponType());

  // An attack that was never made costs no charge
  if(interval === null) {
    return;
  }

  if(weapon.hasCharges()) {
    weapon.consumeCharge();
  }

  return interval;

}

ActionHandler.prototype.confirmActionAttack = function(target, skillType) {

  /*
   * ActionHandler.confirmActionAttack
   * Attacks the target and returns the cooldown, or null when the attack was refused
   */

  // The combat handler decides whether the attack may be made at all
  if(!gameServer.world.combatHandler.handlePhysicalCombat(this.player, target)) {
    return null;
  }

  // The swing is a combat try: it trains the weapon only while a recent blood hit keeps the window open
  if(this.player.skills.spendCombatTry()) {
    this.player.skills.add(skillType, 1 * CONFIG.WORLD.SKILL_RATE);
  }

  return this.player.getAttackInterval();

}

ActionHandler.prototype.handleWandCombat = function(target, weapon) {

  /*
   * ActionHandler.handleWandCombat
   * Handles attacking with a wand equipped
   */

  // Confirm player can see the creature for distance fighting
  if(!gameServer.world.hasLineOfSight(this.player, target)) {
    return;
  }

  if(!this.player.isWithinRangeOf(target, weapon.getRange())) {
    return;
  }

  // A wand that may not be fired costs neither mana nor a shot
  if(!gameServer.world.combatHandler.canHarm(this.player, target)) {
    return;
  }

  if(this.player.getMana() < WAND_MANA_COST) {
    return;
  }

  this.player.spendMana(WAND_MANA_COST);

  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.ENERGYHIT);

  // Effect
  gameServer.world.sendDistanceEffect(
    this.player.getPosition(),
    target.getPosition(),
    CONST.EFFECT.PROJECTILE.ENERGY
  );

  let damage = new Damage(weapon.getDamage(), DAMAGE.ENERGY);

  gameServer.world.combatHandler.handleDamage(this.player, target, damage);

  // Cool down for the attack interval
  return this.player.getAttackInterval();

}

export { ActionHandler };
