import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

// The effect flashed on every poison tick, and on an immune creature that shrugs it off
export const EFFECT = CONST.EFFECT.MAGIC.GREEN_RINGS;

// Every tick spends this share of the remaining pool, rounded up so it always takes at least one point
export const start = function(creature) {

  /*
   * start
   * The pool only drains on a tick, so application just announces the poison
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  creature.sendCancelMessage("You were poisoned!");

}

export const extend = function(creature, condition) {

  /*
   * extend
   * A re-poisoning only takes hold when its pool is larger than what still remains
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);

  let incoming = condition.getProperty("total", 0);

  if(incoming > this.getProperty("total", 0)) {
    this.setProperty("total", incoming);
  }

}

export const expire = function(creature) {

  creature.sendCancelMessage("You feel healthy again.");

}

export const tick = function(creature) {

  /*
   * tick
   * Spends a rounded-up share of the remaining pool and ends the poison once it is empty
   */

  const DECAY_FRACTION = 0.05;

  let remaining = this.getProperty("total", 0);
  let damage = Math.ceil(DECAY_FRACTION * remaining);

  gameServer.world.sendMagicEffect(creature.getPosition(), EFFECT);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(damage, DAMAGE.POISON));

  let left = remaining - damage;
  this.setProperty("total", left);

  // Pool spent: end the poison (fires expire -> "You feel healthy again.")
  if(left <= 0) {
    creature.conditionHandler.removeCondition(this.getId());
  }

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
