import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

export const start = function(creature) {

  /*
   * start
   * Callback fired when a searing field takes hold: one burst of fire and no lingering burn
   */

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.HITBYFIRE);
  gameServer.world.combatHandler.applyDamage(this.getSource(), creature, new Damage(300, DAMAGE.FIRE));

}
