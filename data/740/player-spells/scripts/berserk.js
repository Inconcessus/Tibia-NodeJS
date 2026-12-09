import { SPELL } from "../../spells/definitions.js";
import { Properties } from "#combat/properties.js";

export function manaCost(player, parameter) {

  /*
   * manaCost
   * Berserk charges four mana per experience level of the caster
   */

  return 4 * player.getLevel();

}

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Berserk: rolls the damage and delegates to the universal berserk effect
   */

  let level = source.getLevel();
  let properties = new Properties();
  properties.set("amount", Math.floor(Number.prototype.random(2.4, 4.0) * level));

  return source.spellbook.castSpell(SPELL.BERSERK, target, properties);

}
