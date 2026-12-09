import { UNIQUE_ID } from "#data/unique/identifiers.js";
import { Position } from "#core/position.js";

const SWITCH_OFF = 1945;
const SWITCH_ON = 1946;
const MAGIC_WALL = 1497;

// Server positions use inverted Z: map-editor z 15 is server z 0.
const NORTH_WALL = { position: new Position(32259, 31890, 5), aside: new Position(32259, 31889, 5) };
const SOUTH_WALL = { position: new Position(32259, 31891, 5), aside: new Position(32259, 31892, 5) };

// Each wall in the passage has a lever far away that drops it, and a hidden tile behind it that raises
// it again once someone has passed through
const WALLS = new Map([
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_LEVER_NORTH, NORTH_WALL ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_LEVER_SOUTH, SOUTH_WALL ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_RESET_NORTH, NORTH_WALL ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_RESET_SOUTH, SOUTH_WALL ]
]);

// The magic wall sealing the trapdoor into the queen's halls, and the lever beside it
const ENTRANCE_WALL_POSITION = new Position(32266, 31860, 4);
const ENTRANCE_LEVER_POSITION = new Position(32266, 31861, 4);

const raiseWall = function(wall) {

  /*
   * raiseWall
   * Raises a passage wall, first pushing aside whatever stands in its way
   */

  let tile = gameServer.world.getTileFromWorldPosition(wall.position);

  if(tile.hasItem(MAGIC_WALL)) {
    return;
  }

  for(let creature of Array.from(tile.getCreatures())) {
    gameServer.world.creatureHandler.teleportCreature(creature, wall.aside);
  }

  let aside = gameServer.world.getTileFromWorldPosition(wall.aside);

  for(let thing of Array.from(tile.getItems())) {
    if(thing.isMoveable()) {
      aside.addThing(tile.removeThing(thing, thing.getCount()));
    }
  }

  tile.addItem(MAGIC_WALL);

}

const closeEntrance = function(lever) {

  /*
   * closeEntrance
   * Seals the trapdoor again and throws its lever back
   */

  let wallTile = gameServer.world.getTileFromWorldPosition(ENTRANCE_WALL_POSITION);

  if(!wallTile.hasItem(MAGIC_WALL)) {
    wallTile.addItem(MAGIC_WALL);
  }

  lever.transform(SWITCH_OFF);

}

export function use(player, item) {

  /*
   * use
   * Drops the passage wall the lever guards, or raises it again when the lever is thrown back
   */

  let wall = WALLS.get(item.getUniqueId());

  if(item.getId() === SWITCH_OFF) {
    gameServer.world.getTileFromWorldPosition(wall.position).removeItem(MAGIC_WALL);
    item.transform(SWITCH_ON);
    return true;
  }

  raiseWall(wall);
  item.transform(SWITCH_OFF);

  return true;

}

export function enterWallReset(tile, creature) {

  /*
   * enterWallReset
   * The hidden tile behind a passage wall raises it again behind whoever walks past
   */

  raiseWall(WALLS.get(tile.getUniqueId()));

  return true;

}

export function useEntranceLever(player, item) {

  /*
   * useEntranceLever
   * Unseals the trapdoor into the queen's halls, or seals it again when the lever is thrown back
   */

  if(item.getId() === SWITCH_OFF) {
    gameServer.world.getTileFromWorldPosition(ENTRANCE_WALL_POSITION).removeItem(MAGIC_WALL);
    item.transform(SWITCH_ON);
    return true;
  }

  closeEntrance(item);

  return true;

}

export function enterEntrancePlate(tile, creature) {

  /*
   * enterEntrancePlate
   * Whoever drops through the trapdoor lands on the plate below it, which seals the trapdoor behind them
   */

  let lever = gameServer.world.getTileFromWorldPosition(ENTRANCE_LEVER_POSITION).getItem(SWITCH_ON);

  if(lever === null) {
    return false;
  }

  closeEntrance(lever);

  return true;

}
