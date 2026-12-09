import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: heals the target
   * The heal amount is carried by the damage property (scaled like spell damage)
   */

  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  // Healing lifts a paralyze
  target.removeCondition(CONST.CONDITION.PARALYZED);

  gameServer.world.combatHandler.applyHealing(source, target, properties.get("amount"));

  return true;

}
