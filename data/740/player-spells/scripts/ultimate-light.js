import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Ultimate Light: the brightest, longest-lasting light — delegates to the universal light effect
   */

  let properties = new Properties();
  properties.set("ticks", 8);
  properties.set("interval", 2 * 60 * 1000);

  return source.spellbook.castSpell(SPELL.LIGHT, target, properties);

}
