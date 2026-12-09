import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

// The effect flashed on every energy tick, and on an immune creature that shrugs it off
export const EFFECT = CONST.EFFECT.MAGIC.ENERGYHIT;

export const start = function(creature) {

  /*
   * Function onStart
   * Callback fired on condition start
   */

  let damage = this.getProperty("damage", 35);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  creature.sendCancelMessage("You were electrified!");
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.ENERGY));

}

export const extend = function(creature, condition) {

  /*
   * Function onExpire
   * Callback fired on condition is extended with a new condition
   */

  // Overwrite ticks
  this.setProperties(condition.getProperties());

  let damage = this.getProperty("damage", 35);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.ENERGY));

}

export const expire = function(creature) {

  /*
   * Function onExpire
   * Callback fired on condition expire
   */

  creature.sendCancelMessage("You feel better again.");

}

export const tick = function(creature) {

  let damage = this.getProperty("damage", 35);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.ENERGY));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
