import { SPELL } from "../../spells/definitions.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Undead Legion: delegates to the universal undead legion effect
   */

  return source.spellbook.castSpell(SPELL.UNDEAD_LEGION, target);

}
