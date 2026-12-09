import CONST from "#const/constants.json" with { "type": "json" };

import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Haste: delegates to the universal haste effect
   */

  // Utani hur: hasted speed is BaseSpeed * 1.3 - 24, stored as the delta our speed model adds
  let baseSpeed = source.getBaseSpeed();
  let strength = Math.round(baseSpeed * 1.3 - 24) - baseSpeed;

  // A stronger haste (e.g. strong haste) already active blocks the weaker one
  if(source.conditionHandler.hasCondition(CONST.CONDITION.HASTE)) {
    if(source.conditionHandler.getCondition(CONST.CONDITION.HASTE).getProperty("strength", 0) > strength) {
      source.sendCancelMessage("A more powerful spell is already active.");
      return false;
    }
  }

  let properties = new Properties();
  properties.set("strength", strength);
  properties.set("duration", 66000);

  return source.spellbook.castSpell(SPELL.HASTE, target, properties);

}
