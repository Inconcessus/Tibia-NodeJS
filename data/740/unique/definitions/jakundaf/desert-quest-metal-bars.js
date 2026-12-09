import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  METAL_BARS: 1547,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

const BARS_POSITIONS = [
  new Position(32568, 32078, 3),
  new Position(32569, 32078, 3)
];

export default function useLever(player, item) {

  /*
   * useLever
   * Pulling the lever clears the metal bars for good and is spent doing it: the way stays open for
   * whoever comes after
   */

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let removed = false;

  for(let position of BARS_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile.removeItem(ITEM_ID.METAL_BARS, 1)) {
      removed = true;
    }

  }

  if(!removed) {
    return false;
  }

  item.transform(ITEM_ID.SWITCH_ON);

  return true;

}
