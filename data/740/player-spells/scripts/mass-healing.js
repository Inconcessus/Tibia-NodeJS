import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Mass Healing: rolls the heal amount once and delegates to the universal mass healing effect,
   * which mends every player in the circle for that same amount
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 1.6, 2.4 ]));

  return source.spellbook.castSpell(SPELL.MASS_HEALING, target, properties);

}
