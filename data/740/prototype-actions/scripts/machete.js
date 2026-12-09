import { Tile } from "#world/tile.js";

export default function useMacheteWith(player, item, tile) {

  /*
   * useMacheteWith
   * Callback fired when a machete is used with something
   */

  if(!(tile instanceof Tile)) {
    return true;
  }

  let thing = tile.getTopItem();

  if(thing === null) {
    return true;
  }

  // Cut the grass
  if(thing.id === 2782) {
    thing.replace(gameServer.database.createThing(2781));
  }

  // Clear the wild growth
  if(thing.id === 1499) {
    thing.remove();
  }

  return true;

}
