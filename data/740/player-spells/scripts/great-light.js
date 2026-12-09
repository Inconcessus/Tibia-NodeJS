import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Great Light: a brighter, longer-lasting light than the base spell — delegates to the
   * universal light effect
   */

  let properties = new Properties();
  properties.set("ticks", 4);
  properties.set("interval", 2 * 60 * 1000);

  return source.spellbook.castSpell(SPELL.LIGHT, target, properties);

}
