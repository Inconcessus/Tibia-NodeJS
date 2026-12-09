import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, parameter) {

  let condition = new Condition(CONST.CONDITION.MANASHIELD, 1, 10000);

  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  target.addCondition(condition);

  return true;

}
