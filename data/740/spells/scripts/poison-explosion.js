import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: poison damage in a circle around the target position
   */

  let size = properties.get("size", 4);
  let damage = new Damage(properties.get("amount"), DAMAGE.POISON);

  // Only send a projectile when the blast travels somewhere (self casts explode around the source)
  if(source !== target) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), CONST.EFFECT.PROJECTILE.POISON);
  }

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.circle, size, damage, CONST.EFFECT.MAGIC.POISONAREA);

  return true;

}
