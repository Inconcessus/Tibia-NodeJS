import { SPELL } from "../../spells/definitions.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Antidote: delegates to the universal antidote effect
   */

  return source.spellbook.castSpell(SPELL.ANTIDOTE, target);

}
