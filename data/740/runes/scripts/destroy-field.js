import { SPELL } from "../../spells/definitions.js";
import { Tile } from "#world/tile.js";

export default function onCast(source, target) {

  /*
   * onCast
   * Callback fired when the destroy field rune is used on a target tile: removes the
   * magic field lying on it
   */

  // Only a tile in the game world holds a field to destroy
  if(!(target instanceof Tile)) {
    return false;
  }

  // Delegate to spell
  return source.spellbook.castSpell(SPELL.DESTROY_FIELD, target);

}
