import { Position } from "#core/position.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";

// Each row of the barrier across the corridor throws whatever crosses it twelve tiles back the way it came
const THROWBACK_Y = new Map([
  [ UNIQUE_ID.CARLIN_BANSHEE_BARRIER_NORTH, 31886 ],
  [ UNIQUE_ID.CARLIN_BANSHEE_BARRIER_SOUTH, 31911 ]
]);

const getThrowback = function(tile) {

  /*
   * getThrowback
   * Returns the position in the same column that the barrier row throws back to
   */

  let position = tile.getPosition();

  return new Position(position.x, THROWBACK_Y.get(tile.getUniqueId()), position.z);

}

export function enter(tile, creature) {

  /*
   * enter
   * Throws a creature that walks into the barrier back down the corridor
   */

  return gameServer.world.creatureHandler.teleportCreature(creature, getThrowback(tile));

}

export function add(tile, thing) {

  /*
   * add
   * Throws an item that lands on the barrier back down the corridor
   */

  if(!thing.isMoveable()) {
    return false;
  }

  let destination = gameServer.world.getTileFromWorldPosition(getThrowback(tile));

  return destination.addThing(tile.removeThing(thing, thing.getCount()));

}
