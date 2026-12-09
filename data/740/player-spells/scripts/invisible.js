import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Invisible: delegates to the universal invisibility effect
   */

  // Create the haste spell
  let properties = new Properties();
  properties.set("duration", 200000);

  return source.spellbook.castSpell(SPELL.INVISIBLE, target, properties);

}
