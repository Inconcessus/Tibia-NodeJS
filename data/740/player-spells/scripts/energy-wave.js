import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Energy Wave: rolls the damage and delegates to the universal energy wave effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 1.0, 2.0 ]));

  return source.spellbook.castSpell(SPELL.ENERGY_WAVE, target, properties);

}
