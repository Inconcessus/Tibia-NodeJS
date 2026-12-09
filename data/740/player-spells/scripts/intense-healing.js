import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Intense Healing: rolls the heal amount and delegates to the universal healing effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.2, 0.6 ]));

  return source.spellbook.castSpell(SPELL.HEALING, target, properties);

}
