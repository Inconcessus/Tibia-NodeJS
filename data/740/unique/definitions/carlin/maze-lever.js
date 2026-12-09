import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({ SWITCH_OFF: 1945, SWITCH_ON: 1946, HOLE: 383 });

export default function onUse(player, item) {

  /*
   * onUse
   * Opens the maze hole once, then the lever jams in place for good
   */

  const HOLE_POSITION = new Position(32483, 31633, 6);

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  gameServer.world.getTileFromWorldPosition(HOLE_POSITION).replace(ITEM_ID.HOLE);
  item.transform(ITEM_ID.SWITCH_ON);
  return true;

}
