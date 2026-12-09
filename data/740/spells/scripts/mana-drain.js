import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: drains mana from the target, honouring
   * mana-drain protection. The drained mana is destroyed rather than transferred to the caster
   */

  // Ignore self cast
  if(source === target) {
    return false;
  }

  // If projectile was added
  if(properties.has("projectile")) {

    gameServer.world.sendDistanceEffect(
      source.getPosition(),
      target.getPosition(),
      properties.get("projectile", CONST.EFFECT.PROJECTILE.ENERGY)
    );

  }

  gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  gameServer.world.sendMagicEffect(target.getPosition(), properties.get("effect", CONST.EFFECT.MAGIC.MAGIC_BLUE));
  gameServer.world.combatHandler.handleManaDrain(source, target, properties.get("amount"));

  return true;

}
