import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Ultimate Healing: rolls a stronger heal amount and delegates to the universal healing effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 2.0, 3.0 ]));

  return source.spellbook.castSpell(SPELL.HEALING, target, properties);

}
