import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  TRAPDOOR: 427,
  WOODEN_FLOORING: 405
});

// Each henhouse switch controls the hatch in the platform floor above it: off opens the trapdoor,
// on seals it back into solid flooring
const HATCH_POSITIONS = new Map([
  [ UNIQUE_ID.THAIS_CHICKEN_LADDER_LEVER_NORTH, new Position(32400, 32239, 9) ],
  [ UNIQUE_ID.THAIS_CHICKEN_LADDER_LEVER_SOUTH, new Position(32400, 32241, 9) ]
]);

export default function useLever(player, item) {

  /*
   * useLever
   * A henhouse switch swaps the hatch above between an open trapdoor and solid flooring
   */

  let tile = gameServer.world.getTileFromWorldPosition(HATCH_POSITIONS.get(item.getUniqueId()));

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.getId() === ITEM_ID.TRAPDOOR) {
    tile.replace(ITEM_ID.WOODEN_FLOORING);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && tile.getId() === ITEM_ID.WOODEN_FLOORING) {
    tile.replace(ITEM_ID.TRAPDOOR);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
