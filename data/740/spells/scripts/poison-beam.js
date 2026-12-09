import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";
import { Area } from "#world/area.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: a beam of poison over the tiles in front of the source
   */

  let size = properties.get("size", 1);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.HITBYPOISON);
  let damage = new Damage(properties.get("amount"), DAMAGE.POISON);

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.line, size, damage, effect);

  return true;

}
