import { Tile } from "#world/tile.js";

export default function useScythe(player, item, tile) {

  /*
   * Function useScythe
   * Script called when a scythe is used to cut wheat
   */

  if(!(tile instanceof Tile)) {
    return;
  }

  let thing = tile.getTopItem();

  if(thing === null) {
    return;
  }

  // Unripe wheat cannot be cut yet: the scythe only shows what it is
  if(thing.id === 2738) {
    player.sendServerMessage(thing.getLookText(true, true));
    return true;
  }

  if(thing.id !== 2739) {
    return true;
  }

  // Full grown wheat is cut down and yields a bunch of wheat
  thing.replace(gameServer.database.createThing(2737));
  tile.addThing(gameServer.database.createThing(2694));

  return true;

}
