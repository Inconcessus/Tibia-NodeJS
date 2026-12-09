import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  TRAPDOOR: 408,
  STONE_FLOOR: 431,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

// Each throne lever governs one tile: pulling it opens the trapdoor there, pulling it again seals
// the stone flooring back over it. Positions are stored as the server already inverts them.
const LEVER_POSITIONS = new Map([
  [ UNIQUE_ID.KAZORDOON_THRONE_LEVER_1, new Position(32604, 31902, 12) ],
  [ UNIQUE_ID.KAZORDOON_THRONE_LEVER_2, new Position(32605, 31902, 11) ]
]);

export function useLever(player, item) {

  /*
   * useLever
   * Toggles the throne's trapdoor between stone flooring and open hole, the lever following the tile
   */

  let tile = gameServer.world.getTileFromWorldPosition(LEVER_POSITIONS.get(item.getUniqueId()));

  if(tile.id === ITEM_ID.STONE_FLOOR) {
    tile.replace(ITEM_ID.TRAPDOOR);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  } else if(tile.id === ITEM_ID.TRAPDOOR) {
    tile.replace(ITEM_ID.STONE_FLOOR);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
