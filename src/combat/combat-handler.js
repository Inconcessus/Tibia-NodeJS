import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { SPLASH } from "#data/items/identifiers.js";
import { Damage, DAMAGE } from "./damage.js";
import { Player } from "../player/player.js";
import { NPC } from "../npc/npc.js";
import { Monster } from "../creatures/monster.js";
import { Summon } from "../creatures/summon.js";
import { Condition } from "./condition.js";
import { CombatEventPacket } from "../network/protocol.js";

const CombatHandler = function() {

  /*
   * Class CombatHandler
   * Wrapper for all combat related functions
   */

}

CombatHandler.prototype.handlePositionDamage = function(source, position, damage) {

  /*
   * CombatHandler.handlePositionDamage
   * Applies damage to all entities at the given position
   */

  // Get the tile
  let tile = gameServer.world.getTileFromWorldPosition(position);

  if(tile === null) {
    return;
  }

  // Damage all creatures
  for(let creature of tile.getCreatures()) {

    // Area damage never hits its own caster
    if(creature === source) {
      continue;
    }

    // Every relationship rule (NPC, protection zone, monster-vs-monster, PVP) lives in one place
    if(!this.canHarm(source, creature)) {
      continue;
    }

    this.handleDamage(source, creature, damage);

  }

}

CombatHandler.prototype.applyAreaDamage = function(source, target, geometry, size, damage, effect) {

  /*
   * CombatHandler.applyAreaDamage
   * Flashes the effect over the offensive area and damages every creature standing in it
   */

  for(let position of gameServer.world.getHarmfulArea(source, target, geometry, size)) {
    gameServer.world.sendMagicEffect(position, effect);
    this.handlePositionDamage(source, position, damage);
  }

}

CombatHandler.prototype.applyAreaCondition = function(source, target, geometry, size, effect, condition) {

  /*
   * CombatHandler.applyAreaCondition
   * Flashes the effect over the offensive area and applies a fresh copy of the condition to every
   * creature standing in it
   */

  for(let position of gameServer.world.getHarmfulArea(source, target, geometry, size)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // The whole area flashes so that the reach of the spell is visible
    gameServer.world.sendMagicEffect(position, effect);

    for(let creature of tile.getCreatures()) {

      // Area effects never hit their own caster
      if(creature === source) {
        continue;
      }

      // Each victim gets its own instance so their timers never share state
      this.applyCondition(source, creature, condition.clone());

    }

  }

}

CombatHandler.prototype.applyAreaManaDrain = function(source, target, geometry, size, effect, amount) {

  /*
   * CombatHandler.applyAreaManaDrain
   * Flashes the effect over the offensive area and drains mana from every creature standing in it
   */

  for(let position of gameServer.world.getHarmfulArea(source, target, geometry, size)) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile === null) {
      continue;
    }

    // The whole area flashes so that the reach of the spell is visible
    gameServer.world.sendMagicEffect(position, effect);

    for(let creature of tile.getCreatures()) {

      // Area effects never hit their own caster
      if(creature === source) {
        continue;
      }

      this.handleManaDrain(source, creature, amount);

    }

  }

}

CombatHandler.prototype.handleProjectileDamage = function(source, target, projectile, damage, effect = null) {

  /*
   * CombatHandler.handleProjectileDamage
   * Optionally flies a projectile to the target and flashes an impact effect, then damages it
   */

  if(projectile !== null) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }

  if(effect !== null) {
    gameServer.world.sendMagicEffect(target.getPosition(), effect);
  }

  return this.handleDamage(source, target, damage);

}

CombatHandler.prototype.canHarm = function(source, target) {

  /*
   * CombatHandler.canHarm
   * Returns true if the source may harm the target
   */

  // Nothing starts a fight from inside a protection zone
  if(this.isInProtectionZone(source)) {
    return false;
  }

  if(!this.canHarmTarget(source, target)) {
    return false;
  }

  let sourceController = this.getController(source);
  let targetController = this.getController(target);

  if(source === sourceController && sourceController === targetController) {
    return true;
  }

  if(sourceController === targetController) {
    return false;
  }

  if(sourceController instanceof Monster && targetController instanceof Monster) {
    return false;
  }

  return true;

}

CombatHandler.prototype.isInProtectionZone = function(source) {

  /*
   * CombatHandler.isInProtectionZone
   * Returns true when whoever acts through the source stands on a protected tile
   */

  let controller = this.getController(source);

  if(controller === null) {
    return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(controller.getPosition());

  if(tile === null) {
    return false;
  }

  return tile.isProtectionZone();

}

CombatHandler.prototype.canHarmTarget = function(source, target) {

  /*
   * CombatHandler.canHarmTarget
   * Returns true if the shared target protection and PVP rules allow harm
   */

  // NPCs are never harmed by anything
  if(target instanceof NPC) {
    return false;
  }

  // A creature standing in a protection zone cannot be harmed
  let tile = gameServer.world.getTileFromWorldPosition(target.getPosition());
  if(tile !== null && tile.isProtectionZone()) {
    return false;
  }

  // PVP is disabled: no player -> player harm, and a summon carries the rules of its owner
  if(!CONFIG.SERVER.PVP.ENABLED) {
    if(this.getController(source) instanceof Player && target instanceof Player) {
      return false;
    }
  }

  return true;

}

CombatHandler.prototype.canFieldHarm = function(source, target) {

  /*
   * CombatHandler.canFieldHarm
   * Returns true if a field may harm the target: fields obey shared protections but may cross monster relationships
   */

  return this.canHarmTarget(source, target);

}

CombatHandler.prototype.isPlayerSummon = function(creature) {

  /*
   * CombatHandler.isPlayerSummon
   * Returns true when the creature was summoned, however indirectly, by a player
   */

  if(!(creature instanceof Summon)) {
    return false;
  }

  return this.getController(creature) instanceof Player;

}

CombatHandler.prototype.getController = function(creature) {

  /*
   * CombatHandler.getController
   * Returns the creature that acts through the passed creature
   */

  // Summons may summon themselves: walk up to the creature that nobody summoned
  while(creature instanceof Summon) {
    creature = creature.getOwner();
  }

  return creature;

}

CombatHandler.prototype.handleDamage = function(source, target, damage) {

  /*
   * CombatHandler.handleDamage
   * Initiates harm from source to target
   */

  // A target that may not be harmed takes nothing
  if(!this.canHarm(source, target)) {
    return 0;
  }

  return this.applyDamage(source, target, damage);

}

CombatHandler.prototype.applyDamage = function(source, target, damage) {

  /*
   * CombatHandler.applyDamage
   * Applies damage whose harm was already authorised
   */

  // NPCs cannot be damaged at all
  if(target instanceof NPC) {
    return 0;
  }

  // Activate locks
  if(source instanceof Player) {
    source.combatLock.activate();
  }

  // If player lock
  if(target instanceof Player) {
    target.combatLock.activate();
  }

  // Apply equipment protection (players)
  if(target instanceof Player) {
    damage = damage.applyModifier(target.equipment.applyProtection(damage.getType()));
  }

  // Creature weakness / strengths
  if(target instanceof Monster) {
    damage = damage.applyModifier(target.getImmunityModifier(damage.getType()));
  }

  // Reduce damage on summons by a factor
  if(this.isPlayerSummon(target)) {
    damage = damage.applyModifier(CONFIG.WORLD.SUMMONS.DAMAGE_TAKEN_MODIFIER);
  }

  // Physical damage is reduced by armor after other equipment modifiers
  if(damage.getType() === DAMAGE.PHYSICAL) {
    damage = new Damage(Math.max(0, damage.getDamage() - target.getArmor()), damage.getType());
  }

  // Nothign remains
  if(damage.getDamage() === 0) {
    this.reportDamage(source, target, 0);
    gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.BLOCKHIT);
    return 0;
  }

  let damageValue = damage.getDamage();

  // Mana shield application
  if(target.hasCondition(CONST.CONDITION.MANASHIELD)) {
    let manaUsed = Math.min(target.mana, damageValue);
    if(manaUsed > 0) {
      gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
      target.speechHandler.emote(manaUsed, CONST.COLOR.BLUE);
      target.decreaseMana(source, manaUsed);
      damageValue = damageValue - manaUsed;
    }
  }

  // Limit to the maximum health of the target
  damageValue = Math.min(damageValue, target.getHealth());

  // Both involved players receive the same authoritative
  this.reportDamage(source, target, damageValue);

  if(damageValue === 0) {
    return 0;
  }

  // Physical damage draws blood, which opens the attacker's skill-advance window
  if(damage.getType() === DAMAGE.PHYSICAL) {

    // Add blood type to the floor
    gameServer.world.sendMagicEffect(target.getPosition(), target.getBloodType());
    gameServer.world.addSplash(SPLASH.SPATTER, target.getPosition(), target.getFluidType());

    if(source instanceof Player) {
      source.skills.registerBloodHit();
    }

  }

  // Damage based on the fluid type of the creature when physical
  if(damage.getType() === DAMAGE.PHYSICAL) {
    target.speechHandler.emote(damageValue, target.getFluidColor());
  } else {
    target.speechHandler.emote(damageValue, damage.getColor());
  }

  // Remove health from target and report how much was actually taken
  target.decreaseHealth(source, damageValue);

  return damageValue;

}

CombatHandler.prototype.reportDamage = function(source, target, damage) {

  /*
   * CombatHandler.reportDamage
   * Reports dealt damage to the victim and to the player who controls the actor
   */

  this.reportCombatEvent(source, target, damage, false);

}

CombatHandler.prototype.reportHealing = function(source, target, value) {

  /*
   * CombatHandler.reportHealing
   * Reports restored health to the healed target and to the player who cast the heal
   */

  this.reportCombatEvent(source, target, value, true);

}

CombatHandler.prototype.reportCombatEvent = function(source, target, value, heal) {

  /*
   * CombatHandler.reportCombatEvent
   * Reports a combat event to the target and to the player who controls the actor, if either exists
   */

  let controller = this.getController(source);

  if(target instanceof Player) {
    target.write(new CombatEventPacket(source, controller, target, value, heal));
  }

  if(controller instanceof Player && controller !== target) {
    controller.write(new CombatEventPacket(source, controller, target, value, heal));
  }

}

CombatHandler.prototype.applyHealing = function(source, target, amount) {

  /*
   * CombatHandler.applyHealing
   * Restores health and reports the amount actually restored: the heal inverse of applyDamage
   */

  // A heal past the maximum only restores the missing health: that smaller amount is what is reported
  let restored = Math.min(amount, target.getHealthMax() - target.getHealth());

  if(restored <= 0) {
    return 0;
  }

  target.increaseHealth(source, restored);

  // Both the healed target and the healer are told how much was mended
  this.reportHealing(source, target, restored);

  return restored;

}

CombatHandler.prototype.applyCondition = function(source, target, condition) {

  /*
   * CombatHandler.applyCondition
   * Applies a harmful condition from source to target
   */

  if(!this.canHarm(source, target)) {
    return false;
  }

  return this.applyAuthorizedCondition(source, target, condition);

}

CombatHandler.prototype.applyFieldCondition = function(source, target, condition) {

  /*
   * CombatHandler.applyFieldCondition
   * Applies a field condition while allowing monster-created fields to harm other monsters
   */

  if(!this.canFieldHarm(source, target)) {
    return false;
  }

  return this.applyAuthorizedCondition(source, target, condition);

}

CombatHandler.prototype.applyAuthorizedCondition = function(source, target, condition) {

  /*
   * CombatHandler.applyAuthorizedCondition
   * Applies a condition after its harm policy has already authorised the source and target
   */

  if(source instanceof Player) {
    source.combatLock.activate();
  }

  if(target instanceof Player) {
    target.combatLock.activate();
  }

  // Remember who applied it: the ticks resolve this back to a creature (or nobody, once it is gone)
  condition.setSource(source);
  target.addCondition(condition);

  return true;

}

CombatHandler.prototype.handleManaDrain = function(source, target, amount) {

  /*
   * CombatHandler.handleManaDrain
   * Drains mana from the target
   */

  if(!this.canHarm(source, target)) {
    return 0;
  }

  if(!(target instanceof Player)) {
    return 0;
  }

  // Mana-drain protection scales the amount before it is taken
  let damage = new Damage(amount, DAMAGE.MANA_DRAIN).applyModifier(target.equipment.applyProtection(DAMAGE.MANA_DRAIN));
  let drained = Math.min(damage.getDamage(), target.getMana());

  if(drained <= 0) {
    return 0;
  }

  if(source instanceof Player) {
    source.combatLock.activate();
  }

  target.combatLock.activate();
  target.decreaseMana(source, drained);
  target.speechHandler.emote(drained, CONST.COLOR.BLUE);

  return drained;

}

CombatHandler.prototype.handlePhysicalCombat = function(source, target) {

  /*
   * CombatHandler.handlePhysicalCombat
   * Handles combat between a creature and its target and returns whether the attack was made
   */

  // Refused attacks do not consume a shielding block
  if(!this.canHarm(source, target)) {
    return false;
  }

  if(source instanceof Player) {
    source.combatLock.activate();
  }

  if(target instanceof Player) {
    target.combatLock.activate();
  }

  let remainingDamage = source.getAttack();

  // A blow to the back gives the target no chance to raise its shield: shielding is skipped entirely
  if(!target.isFacingAwayFrom(source.getPosition())) {

    // Being attacked is a combat try for a player target
    let credited = (target instanceof Player) && target.skills.spendCombatTry();

    // Blocked by defense
    if(target.hasShielding()) {

      // Decrease shielding
      target.decreaseShielding(credited);

      remainingDamage = Math.max(0, remainingDamage - target.getDefense());

      if(remainingDamage === 0) {
        this.reportDamage(source, target, 0);

        gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.POFF);

        // A blocked swing is still a swing
        return true;

      }

    }

  }

  // Armor and all remaining modifiers are handled centrally
  let damageDealt = this.handleDamage(source, target, new Damage(remainingDamage, DAMAGE.PHYSICAL));

  // A venomous monster poisons whatever its bite lands on with its own total poison pool
  if(damageDealt > 0 && source instanceof Monster && source.appliesMeleePoison()) {
    this.applyCondition(source, target, new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": source.getMeleePoisonTotal() }));
  }

  return true;

}

CombatHandler.prototype.handleDistanceCombat = function(source, target, damage) {

  /*
   * CombatHandler.handleDistanceCombat
   * Handles a landed distance attack without applying shield or weapon defense
   */

  this.handleDamage(source, target, new Damage(damage, DAMAGE.PHYSICAL));

}

export { CombatHandler };
