import CONST from "#const/constants.json" with { "type": "json" };
import { Area } from "#world/area.js";
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * The scream bursts in a circle around the banshee (a self-cast, so the target is the banshee itself)
   */

  // Life drain damage
  let size = properties.get("size", 3);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.SOUND_RED);
  let damage = new Damage(properties.get("amount"), DAMAGE.LIFE_DRAIN);

  gameServer.world.combatHandler.applyAreaDamage(source, target, Area.circle, size, damage, effect);

  return true;

}
