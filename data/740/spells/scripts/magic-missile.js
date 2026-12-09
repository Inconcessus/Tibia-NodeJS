import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Sends an energy magic missile from source to target
   */

  // A self cast only flashes on the caster's own tile
  if(source === target) {
    gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.ENERGYHIT);
    return true;
  }

  let damage = new Damage(properties.get("amount"), DAMAGE.ENERGY);

  gameServer.world.combatHandler.handleProjectileDamage(source, target, CONST.EFFECT.PROJECTILE.ENERGY, damage, CONST.EFFECT.MAGIC.ENERGYHIT);

  return true;

}
