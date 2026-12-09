import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: turns the target invisible
   */

  let duration = properties.get("duration", 10000);

  target.addCondition(new Condition(CONST.CONDITION.INVISIBLE, 1, duration));

  return true;

}
