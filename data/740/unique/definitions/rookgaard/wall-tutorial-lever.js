import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({ SWITCH_OFF: 1945, SWITCH_ON: 1946, WALL: 1026 });
const WALL_POSITION = new Position(32095, 32173, 7);

export default function(player, item) {

  let tile = gameServer.world.getTileFromWorldPosition(WALL_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(ITEM_ID.WALL)) {
    tile.removeItem(ITEM_ID.WALL);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(ITEM_ID.WALL)) {
    tile.addItem(ITEM_ID.WALL);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;
}
