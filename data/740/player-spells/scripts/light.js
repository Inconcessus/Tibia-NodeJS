import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Light: a short, dim light — delegates to the universal light effect
   */

  let properties = new Properties();
  properties.set("ticks", 2);
  properties.set("interval", 2 * 60 * 1000);

  return source.spellbook.castSpell(SPELL.LIGHT, target, properties);

}
