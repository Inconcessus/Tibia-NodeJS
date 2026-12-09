import CONST from "#const/constants.json" with { "type": "json" };

import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: fire damage in an area around the target
   */

  let geometry = properties.get("geometry", Area.circle);
  let size = properties.get("size", 1);
  let projectile = properties.get("projectile", CONST.EFFECT.PROJECTILE.FIRE);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.FIREAREA);
  let damage = new Damage(properties.get("amount"), DAMAGE.FIRE);

  // Only send a projectile when the fireball travels somewhere (self casts explode around the source)
  if(source.getPosition() !== target.getPosition()) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }

  gameServer.world.combatHandler.applyAreaDamage(source, target, geometry, size, damage, effect);

  return true;

}
