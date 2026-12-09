import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the convince creature rune is used on a target: the spell
   * rejects everything that is not a monster (e.g., the caster or other players)
   */

  // Must target a creature standing on a tile
  if(!(target instanceof Tile)) {
    return false;
  }

  let creature = target.getCreature();

  if(creature === null) {
    return false;
  }

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.CONVINCE_CREATURE, creature);

}
