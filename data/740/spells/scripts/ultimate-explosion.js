import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast: an explosion centered on the source that covers every
   * tile of the cross around it (AREA_CROSS5X5)
   */

  let damage = new Damage(properties.get("amount"), DAMAGE.PHYSICAL);

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.cross, 6, damage, CONST.EFFECT.MAGIC.EXPLOSIONAREA);

  return true;

}
