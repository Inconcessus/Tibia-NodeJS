import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: heavy single target damage
   */

  let projectile = properties.get("projectile", CONST.EFFECT.PROJECTILE.DEATH);
  let effect = properties.get("effect", CONST.EFFECT.MAGIC.MORTAREA);
  let damage = new Damage(properties.get("amount"), DAMAGE.PHYSICAL);

  gameServer.world.combatHandler.handleProjectileDamage(source, target, projectile, damage, effect);

  return true;

}
