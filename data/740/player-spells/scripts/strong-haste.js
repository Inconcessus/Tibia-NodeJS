import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Strong Haste: delegates to the same universal haste effect as haste
   */

  // Utani gran hur: hasted speed is BaseSpeed * 1.7 - 56, stored as the delta our speed model adds
  let baseSpeed = source.getBaseSpeed();

  let properties = new Properties();
  properties.set("strength", Math.round(baseSpeed * 1.7 - 56) - baseSpeed);
  properties.set("duration", 44000);

  return source.spellbook.castSpell(SPELL.HASTE, target, properties);

}
