import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: gives the target a light condition of
   * the passed strength (ticks) and tick interval, defaulting to the base light spell when unset
   */

  let ticks = properties.get("ticks", 2);
  let interval = properties.get("interval", 1000);

  target.addCondition(new Condition(CONST.CONDITION.LIGHT, ticks, interval));

  return true;

}
