import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * A wave of energy that expands over the tiles in front of the caster
   */

  let geometry = properties.get("geometry", Area.wave);
  let size = properties.get("size", [2, 3]);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.TELEPORT);
  let damage = new Damage(properties.get("amount"), DAMAGE.ENERGY);

  gameServer.world.combatHandler.applyAreaDamage(source, target, geometry, size, damage, effect);

  return true;

}
