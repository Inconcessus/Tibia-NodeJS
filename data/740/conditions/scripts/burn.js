import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

// The effect flashed on every burn, and on an immune creature that shrugs it off
export const EFFECT = CONST.EFFECT.MAGIC.HITBYFIRE;

export const start = function(creature) {

  /*
   * start
   * Callback fired on condition start
   */

  creature.sendCancelMessage("You are burning!");

  let damage = this.getProperty("damage", 20);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.FIRE));

}

export const extend = function(creature, condition) {

  /*
   * extend
   * Callback fired on condition is extended with a new condition
   */

  // Resets the ticks and interval
  this.reset();

  let damage = this.getProperty("damage", 20);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.FIRE));

}

export const expire = function(creature) {

  /*
   * onExpire
   * Callback fired on condition expire
   */

  creature.sendCancelMessage("You are no longer burning.");

}

export const tick = function(creature) {

  /*
   * tick
   * Callback fired every condition tick
   */

  let damage = this.getProperty("damage", 10);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.FIRE));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
