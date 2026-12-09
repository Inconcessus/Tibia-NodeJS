import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Light Healing: rolls a weaker heal amount and delegates to the universal healing effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.1, 0.3 ]));

  return source.spellbook.castSpell(SPELL.HEALING, target, properties);

}
