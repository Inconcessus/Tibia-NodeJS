import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  WATER: 493,
  BRIDGE: 1284,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

// Positions use the server's inverted floor coordinate: map Z=10 becomes 5
const BRIDGE_POSITIONS = [
  new Position(32410, 32231, 5),
  new Position(32411, 32231, 5),
  new Position(32410, 32232, 5),
  new Position(32411, 32232, 5)
];

// The middle row of the north dungeon's bridge, which its switch breaks away into the water
const NORTH_DUNGEON_BRIDGE_POSITIONS = [
  new Position(32517, 32267, 5),
  new Position(32518, 32267, 5)
];

// Each switch flips its partner at the other end of the bridge so both always show the same state
const LEVER_POSITIONS = [
  new Position(32413, 32230, 5),
  new Position(32417, 32254, 5)
];

const clearTile = function(tile, position) {

  /*
   * clearTile
   * Moves whatever stands or lies loose on a tile onto the tile at the given position
   */

  for(let creature of Array.from(tile.getCreatures())) {
    gameServer.world.creatureHandler.teleportCreature(creature, position);
  }

  let destination = gameServer.world.getTileFromWorldPosition(position);

  for(let thing of Array.from(tile.getItems())) {
    if(thing.isMoveable()) {
      destination.addThing(tile.removeThing(thing, thing.getCount()));
    }
  }

}

const floodBridge = function() {

  /*
   * floodBridge
   * Floods the bridge, first pushing whatever stands on it onto the east bank of its row
   */

  for(let position of BRIDGE_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile.getId() !== ITEM_ID.BRIDGE) {
      continue;
    }

    clearTile(tile, new Position(32412, position.y, position.z));
    tile.replace(ITEM_ID.WATER);

  }

}

const layBridge = function() {

  /*
   * layBridge
   * Lays the bridge back over the water
   */

  for(let position of BRIDGE_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile.getId() === ITEM_ID.WATER) {
      tile.replace(ITEM_ID.BRIDGE);
    }

  }

}

export function useBridgeLever(player, item) {

  /*
   * useBridgeLever
   * Floods the bridge when the switch is thrown on and lays it again when thrown back
   */

  let partnerPosition = LEVER_POSITIONS.find(position => !position.equals(item.getPosition()));
  let partner = gameServer.world.getTileFromWorldPosition(partnerPosition).getItem(item.getId());

  if(item.getId() === ITEM_ID.SWITCH_OFF) {
    floodBridge();
    item.transform(ITEM_ID.SWITCH_ON);
    partner.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  layBridge();
  item.transform(ITEM_ID.SWITCH_OFF);
  partner.transform(ITEM_ID.SWITCH_OFF);

  return true;

}

export function useNorthDungeonLever(player, item) {

  /*
   * useNorthDungeonLever
   * Thrown back once, the switch breaks the middle of the north dungeon's bridge into the water
   */

  if(item.getId() !== ITEM_ID.SWITCH_ON) {
    return false;
  }

  for(let position of NORTH_DUNGEON_BRIDGE_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(tile.getId() !== ITEM_ID.BRIDGE) {
      continue;
    }

    clearTile(tile, new Position(position.x, 32268, position.z));
    tile.replace(ITEM_ID.WATER);

  }

  item.transform(ITEM_ID.SWITCH_OFF);

  return true;

}
