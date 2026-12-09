import { Area } from "#world/area.js";
import { Damage } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: damage of the declared type on the tile in front of the caster
   */

  let damage = new Damage(properties.get("amount"), properties.get("damageType"));

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.line, 1, damage, properties.get("effect"));

  return true;

}
