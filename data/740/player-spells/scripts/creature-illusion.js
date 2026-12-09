import { SPELL } from "../../spells/definitions.js";
import { SUMMONABLE } from "#data/monsters/summonable.js";
import { Properties } from "#combat/properties.js";

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Creature Illusion: resolves the spoken creature name (e.g., utevo res ina "orc") to an
   * outfit identifier and delegates to the universal illusion effect, which only deals in identifiers
   */

  let creature = SUMMONABLE.get(String(parameter).toLowerCase());

  // Players may only take on the shape of a creature whose magic allows it
  if(creature === undefined || !creature.illusion) {
    source.sendCancelMessage("You cannot take on the shape of this creature.");
    return false;
  }

  let properties = new Properties();
  properties.set("id", creature.outfit);

  return source.spellbook.castSpell(SPELL.CREATURE_ILLUSION, target, properties);

}
