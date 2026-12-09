import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: hastes the target
   */

  // The caster sets how much speed it adds (absolute) and how long; a bare cast adds nothing
  let condition = new Condition(CONST.CONDITION.HASTE, 1, properties.get("duration", 10000), { "strength": properties.get("strength", 0) });

  // Set the haste properties from the spell
  gameServer.world.sendMagicEffect(target.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  target.addCondition(condition);

  return true;

}
