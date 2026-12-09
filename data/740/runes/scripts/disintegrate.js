import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the disintegrate rune is used on a target tile: removes the top
   * movable item lying on it
   */

  // Only a tile in the game world holds an item to disintegrate
  if(!(target instanceof Tile)) {
    return false;
  }

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.DISINTEGRATE, target);

}
