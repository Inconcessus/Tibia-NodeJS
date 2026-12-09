import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1946,
  SWITCH_ON: 1945,
  DRAWBRIDGE: 1284
});

const BRIDGE_POSITIONS = [
  new Position(32426, 32201, 1),
  new Position(32427, 32201, 1),
  new Position(32427, 32202, 1),
  new Position(32426, 32202, 1)
];

export default function useLever(player, item) {

  /*
   * useLever
   * Raises and lowers the Mintwallin bridge: the four planks are the tile ground itself over open
   * moat, so they are removed (ground id 0) and restored rather than added or swapped
   */

  let tiles = BRIDGE_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));

  if(item.getId() === ITEM_ID.SWITCH_OFF && tiles.every(tile => tile.getId() === ITEM_ID.DRAWBRIDGE)) {
    for(let tile of tiles) {
      tile.replace(0);
    }
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && tiles.every(tile => tile.getId() === 0)) {
    for(let tile of tiles) {
      tile.replace(ITEM_ID.DRAWBRIDGE);
    }
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
