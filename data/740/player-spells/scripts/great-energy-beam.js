import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Great Energy Beam: rolls the damage and delegates to the universal energy beam effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.4, 2.0 ]));
  properties.set("size", 8);

  return source.spellbook.castSpell(SPELL.ENERGY_BEAM, target, properties);

}
