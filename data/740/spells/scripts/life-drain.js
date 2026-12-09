import CONST from "#const/constants.json" with { "type": "json" };
import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: drains life from the target to the source
   */

  // Ignore self cast
  if(source === target) {
    return false;
  }

  // Some casters hurl a death missile and flash their own impact colour on the victim
  let projectile = properties.get("projectile", null);
  if(projectile !== null) {
    gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), projectile);
  }
  gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  gameServer.world.sendMagicEffect(target.getPosition(), properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_RED));

  // The caster recovers only the life actually taken: immunity, mana shield, the target's remaining
  // health and the PVP rules all reduce it, so draining a protected target heals little or nothing
  let drained = gameServer.world.combatHandler.handleDamage(source, target, new Damage(properties.get("amount"), DAMAGE.LIFE_DRAIN));
  gameServer.world.combatHandler.applyHealing(source, source, drained);

  return true;

}
