import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: physical damage across the cross around it
   */

  // An ordinary blast is physical; an elemental one (e.g., a fire exori) sets its own type and effect
  let damage = new Damage(properties.get("amount"), properties.get("damageType", DAMAGE.PHYSICAL));
  let size = properties.get("size", 2);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.EXPLOSIONAREA);

  // A blast aimed at a distant square may fly a missile there first
  let projectile = properties.get("projectile", null);
  if(projectile !== null && source.getPosition() !== target.getPosition()) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.cross, size, damage, effect);

  return true;

}
