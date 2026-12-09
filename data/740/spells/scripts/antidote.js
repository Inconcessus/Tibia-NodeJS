import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: cures the target from poison
   */

  // Simply drop the condition
  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  target.conditionHandler.removeCondition(CONST.CONDITION.POISON);

  return true;

}
