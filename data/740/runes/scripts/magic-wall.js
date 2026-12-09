import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the magic wall rune is used on a target
   */

  // Walls are only raised on a tile in the game world
  if(!(target instanceof Tile)) {
    return false;
  }

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.MAGIC_WALL, target);

}
