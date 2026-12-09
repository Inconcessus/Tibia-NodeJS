import { Position } from "#core/position.js";
import { Player } from "#player/player.js";

const WALL_ID = 1036;
const WALL_POSITION = new Position(32692, 32102, 5);
const ASIDE_POSITION = new Position(32691, 32102, 5);

export function enter(tile, creature) {

  /*
   * enter
   * A player stepping onto the tile makes the library's framework wall vanish, opening the way in
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let wallTile = gameServer.world.getTileFromWorldPosition(WALL_POSITION);

  return wallTile.removeItem(WALL_ID);

}

export function exit(tile, creature) {

  /*
   * exit
   * The wall returns once the last player steps off the tile, pushing aside whatever stands in the gap
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(Array.from(tile.getCreatures()).some(other => other instanceof Player)) {
    return false;
  }

  let wallTile = gameServer.world.getTileFromWorldPosition(WALL_POSITION);

  if(wallTile.hasItem(WALL_ID)) {
    return false;
  }

  for(let other of Array.from(wallTile.getCreatures())) {
    gameServer.world.creatureHandler.teleportCreature(other, ASIDE_POSITION);
  }

  let asideTile = gameServer.world.getTileFromWorldPosition(ASIDE_POSITION);

  for(let thing of Array.from(wallTile.getItems())) {
    if(thing.isMoveable()) {
      asideTile.addThing(wallTile.removeThing(thing, thing.getCount()));
    }
  }

  return wallTile.addItem(WALL_ID);

}
