import { Damage, DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: sends the declared projectile at the target
   */

  // Ignore self cast
  if(source === target) {
    return false;
  }

  // A plain missile is physical and leaves no flash; an elemental one sets its own type and impact flash
  let effect = properties.get("effect", null);
  let damage = new Damage(properties.get("amount"), properties.get("damageType", DAMAGE.PHYSICAL));

  gameServer.world.combatHandler.handleProjectileDamage(source, target, properties.get("projectile"), damage, effect);

  return true;

}
