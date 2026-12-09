import { SPELL } from "../../spells/definitions.js";
import { SUMMONABLE } from "#data/monsters/summonable.js";
import { Properties } from "#combat/properties.js";

const getMonsterId = function(name) {

  /*
   * getMonsterId
   * Returns the identifier of the creature that may be summoned under the passed name or null
   */

  if(name === null || name === undefined) {
    return null;
  }

  let lowered = name.toLowerCase().trim();
  let entry = SUMMONABLE.get(lowered);

  // Only the creatures that magic may command answer the call: the ones flagged unsummonable refuse
  if(entry === undefined || entry.summonable === false) {
    return null;
  }

  for(let [ id, monster ] of gameServer.database.monsters) {
    if(monster.name.toLowerCase() === lowered) {
      return id;
    }
  }

  return null;

}

export function manaCost(player, parameter) {

  /*
   * manaCost
   * Prices Summon Creature at what the named creature is worth: an unknown name costs nothing, but
   * the cast itself refuses the name and never reaches the payment
   */

  let creature = SUMMONABLE.get(String(parameter).toLowerCase());

  if(creature === undefined) {
    return null;
  }

  return creature.summonCost;

}

export default function onCast(source, target, parameter) {

  /*
   * onCast
   * Player Summon Creature: resolves the spoken creature name (e.g., utevo res "orc") to a monster
   * identifier and delegates to the universal summon effect, which only deals in identifiers
   */

  let id = getMonsterId(parameter);

  if(id === null) {
    source.sendCancelMessage("You cannot summon this creature.");
    return false;
  }

  let properties = new Properties();
  properties.set("id", id);

  return source.spellbook.castSpell(SPELL.SUMMON_CREATURE, target, properties);

}
