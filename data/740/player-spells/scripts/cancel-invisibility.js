import { SPELL } from "../../spells/definitions.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Cancel Invisibility: delegates to the universal cancel invisibility effect
   */

  return source.spellbook.castSpell(SPELL.CANCEL_INVISIBILITY, target);

}
