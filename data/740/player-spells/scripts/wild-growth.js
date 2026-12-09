import { SPELL } from "../../spells/definitions.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Wild Growth: delegates to the universal wild growth effect
   */

  return source.spellbook.castSpell(SPELL.WILD_GROWTH, target);

}
