import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  LAVA: 598,
  BRIDGE: 1284
});

const WEST_POSITION = new Position(32685, 32084, 6);
const EAST_POSITION = new Position(32686, 32084, 6);

export default function useLever(player, item) {

  /*
   * useLever
   * Lays a drawbridge across the lava pit and takes it away again: the two tiles are the ground
   * itself, so they are swapped between lava and bridge rather than carrying an item
   */

  let westTile = gameServer.world.getTileFromWorldPosition(WEST_POSITION);
  let eastTile = gameServer.world.getTileFromWorldPosition(EAST_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && westTile.getId() === ITEM_ID.LAVA && eastTile.getId() === ITEM_ID.LAVA) {
    westTile.replace(ITEM_ID.BRIDGE);
    eastTile.replace(ITEM_ID.BRIDGE);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && westTile.getId() === ITEM_ID.BRIDGE && eastTile.getId() === ITEM_ID.BRIDGE) {
    westTile.replace(ITEM_ID.LAVA);
    eastTile.replace(ITEM_ID.LAVA);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
