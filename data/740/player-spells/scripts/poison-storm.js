import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Poison Storm: delegates to the universal poison storm effect
   */

  let properties = new Properties();
  properties.set("size", 6);
  properties.set("amount", source.spellbook.getMagicAmount([ 1.5, 2.5 ]));

  return source.spellbook.castSpell(SPELL.POISON_STORM, target, properties);

}
