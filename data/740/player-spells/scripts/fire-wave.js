import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Fire Wave: rolls the damage and delegates to the universal fire wave effect
   */

  let properties = new Properties();
  properties.set("size", [ 1, 2, 1 ]);
  properties.set("amount", source.spellbook.getMagicAmount([ 0.2, 0.4 ]));

  return source.spellbook.castSpell(SPELL.FIRE_WAVE, target, properties);

}
