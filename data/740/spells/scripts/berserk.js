import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: physical damage to everything standing in the
   * square around the caster, which is three tiles across by default
   */

  // Most berserks land as a physical blow; an elemental one (e.g., an energy berserk) sets its own type
  let damage = new Damage(properties.get("amount"), properties.get("damageType", DAMAGE.PHYSICAL));

  // A size of one reaches the centre tile alone, so the square starts at two
  let size = properties.get("size", 2);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.HITAREA);

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.square, size, damage, effect);

  return true;

}
