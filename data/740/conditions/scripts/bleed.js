import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

// The effect flashed on every bleed tick, and on an immune creature that shrugs it off
export const EFFECT = CONST.EFFECT.MAGIC.DRAWBLOOD;

export const start = function(creature) {

  /*
   * Function onStart
   * Callback fired on condition start
   */

  creature.sendCancelMessage("You are bleeding!");

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(5, DAMAGE.PHYSICAL));

}

export const extend = function(creature, condition) {

  /*
   * Function onExpire
   * Callback fired on condition is extended with a new condition
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  this.setProperties(condition.getProperties());
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(5, DAMAGE.PHYSICAL));

}

export const expire = function(creature) {

  /*
   * Function onExpire
   * Callback fired on condition expire
   */

  creature.sendCancelMessage("You feel better again.");

}

export const tick = function(creature) {

  /*
   * Function onTick
   * Callback fired every condition tick
   */

  // Damage depends on the first tick
  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(2, DAMAGE.PHYSICAL));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
