import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  DRAWBRIDGE: 1284,
  WATER: 493
});

const BRIDGE_POSITIONS = [
  new Position(32627, 31699, 5),
  new Position(32628, 31699, 5),
  new Position(32629, 31699, 5)
];

function clearOnto(source, destination) {

  /*
   * clearOnto
   * Sweeps every stacked item off a bridge tile onto the dump tile before it floods
   */

  for(let thing of Array.from(source.getItems())) {
    let removed = source.removeThing(thing);
    if(removed !== null && !destination.addThing(removed)) {
      source.addThing(removed);
    }
  }

}

export default function onUse(player, item) {

  /*
   * onUse
   * Lays the wasphole drawbridge across the crossing or floods the three tiles back to water
   */

  const DUMP_POSITION = new Position(32626, 31699, 5);

  let tiles = BRIDGE_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));

  if(item.getId() === ITEM_ID.SWITCH_OFF) {

    if(tiles[0].getId() === ITEM_ID.DRAWBRIDGE) {
      let dump = gameServer.world.getTileFromWorldPosition(DUMP_POSITION);
      for(let tile of tiles) {
        clearOnto(tile, dump);
        tile.replace(ITEM_ID.WATER);
      }
    }

    item.transform(ITEM_ID.SWITCH_ON);
    return true;

  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {

    if(tiles[1].getId() === ITEM_ID.WATER) {
      for(let tile of tiles) {
        tile.replace(ITEM_ID.DRAWBRIDGE);
      }
    }

    item.transform(ITEM_ID.SWITCH_OFF);
    return true;

  }

  return false;

}
