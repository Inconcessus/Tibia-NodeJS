import CONST from "#const/constants.json" with { "type": "json" };

import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";
import { DAMAGE } from "#combat/damage.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Death Strike: rolls the damage and delegates to the universal strike effect
   */

  let properties = new Properties();
  properties.set("amount", source.spellbook.getMagicAmount([ 0.35, 0.55 ]));
  properties.set("damageType", DAMAGE.PHYSICAL);
  properties.set("effect", CONST.EFFECT.MAGIC.MORTAREA);

  return source.spellbook.castSpell(SPELL.STRIKE, target, properties);

}
