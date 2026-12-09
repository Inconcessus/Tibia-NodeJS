import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Ultimate Explosion: rolls the damage and delegates to the universal ultimate explosion effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 2.0, 3.0 ]));

  return source.spellbook.castSpell(SPELL.ULTIMATE_EXPLOSION, target, properties);

}
