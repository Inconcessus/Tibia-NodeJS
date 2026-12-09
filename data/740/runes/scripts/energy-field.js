import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the energy field rune is used on a target: fails and is not
   * consumed when the target tile is occupied (e.g., by a creature or the caster)
   */

  // Fields are only created on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.ENERGY_FIELD, target);

}
