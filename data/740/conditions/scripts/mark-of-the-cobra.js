import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

const MARK_DAMAGE = 50;

export const start = function(creature) {

  /*
   * start
   * The mark takes hold: it opens the cobra's path while it lasts and gnaws at its bearer like poison
   * the whole time. Unlike poison, no antidote lifts it, so only reaching the cobra or riding it out
   * ends it
   */

  creature.sendCancelMessage("You feel the mark of the cobra upon you.");

}

export const extend = function(creature, condition) {

  /*
   * extend
   * Stepping on the tile again restarts the countdown
   */

  this.reset();

}

export const tick = function(creature) {

  /*
   * tick
   * Bites like poison: the same green rings and the same earth damage, but for the mark's own toll
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.GREEN_RINGS);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(MARK_DAMAGE, DAMAGE.POISON));

}
