import { Position } from "#core/position.js";
import { Player } from "#player/player.js";

const STALAGMITES_ID = 387;
const STALAGMITES_POSITION = new Position(32771, 32297, 5);

export function enter(tile, creature) {

  /*
   * enter
   * A player standing on the tile clears the dragon cave stalagmites, opening the way through
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let blockedTile = gameServer.world.getTileFromWorldPosition(STALAGMITES_POSITION);

  return blockedTile.removeItem(STALAGMITES_ID);

}

export function exit(tile, creature) {

  /*
   * exit
   * The stalagmites return once the last player steps off, so they never close on someone still there
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(Array.from(tile.getCreatures()).some(other => other instanceof Player)) {
    return false;
  }

  let blockedTile = gameServer.world.getTileFromWorldPosition(STALAGMITES_POSITION);

  if(blockedTile.hasItem(STALAGMITES_ID)) {
    return false;
  }

  return blockedTile.addItem(STALAGMITES_ID);

}
