import { Position } from "#core/position.js";

const WALL = 1025;
const WALL_POSITION_1 = new Position(32796, 31594, 10);
const WALL_POSITION_2 = new Position(32796, 31576, 10);

function closeWall(wallPosition) {

  /*
   * closeWall
   * Puts the brick wall back once the visitor steps off the tile that held it open
   */

  let tile = gameServer.world.getTileFromWorldPosition(wallPosition);

  if(tile.hasItem(WALL)) {
    return;
  }

  tile.addItem(WALL);

}

function openWall(tile, wallPosition) {

  /*
   * openWall
   * Removes the brick wall and arranges for it to return the moment the tile is vacated
   */

  let wallTile = gameServer.world.getTileFromWorldPosition(wallPosition);

  if(wallTile.hasItem(WALL)) {
    wallTile.removeItem(WALL);
  }

  tile.once("exit", () => closeWall(wallPosition));

}

export function enterDraconaTile1(tile, creature) {

  /*
   * enterDraconaTile1
   * Holds the first brick wall open while a visitor stands on its pressure tile
   */

  openWall(tile, WALL_POSITION_1);

}

export function enterDraconaTile2(tile, creature) {

  /*
   * enterDraconaTile2
   * Holds the second brick wall open while a visitor stands on its pressure tile
   */

  openWall(tile, WALL_POSITION_2);

}
