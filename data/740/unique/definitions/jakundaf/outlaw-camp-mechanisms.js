import CONST from "#const/constants.json" with { "type": "json" };
import { Position } from "#core/position.js";

// Item ids the outlaw camp levers shuffle around the map. Several are distinct brick-wall and stone
// pieces that only differ by graphic, so they carry their server id in the name
const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BARREL: 1774,
  MILL: 1384,
  POWER_RING: 2166,
  WALL_1025: 1025,
  WALL_1026: 1026,
  WALL_1207: 1207,
  WALL_1208: 1208,
  STONE_1304: 1304,
  STONE_1309: 1309,
  STONE_1323: 1323,
  STONE_1336: 1336,
  FIRE_FIELD_1487: 1487,
  FIRE_FIELD_1488: 1488
});

function deleteAt(x, y, z, id) {
  gameServer.world.getTileFromWorldPosition(new Position(x, y, z)).removeItem(id);
}

function createAt(x, y, z, id) {
  gameServer.world.getTileFromWorldPosition(new Position(x, y, z)).addItem(id);
}

function moveAllItems(fromX, fromY, fromZ, toX, toY, toZ) {

  /*
   * moveAllItems
   * Translates MoveTopOnMap: relocates every stacked item from one tile onto another. The tile
   * ground (this.id) never moves, so this shifts the dirt piles and clutter and nothing else
   */

  let source = gameServer.world.getTileFromWorldPosition(new Position(fromX, fromY, fromZ));
  let destination = gameServer.world.getTileFromWorldPosition(new Position(toX, toY, toZ));

  for(let thing of Array.from(source.getItems())) {
    let removed = source.removeThing(thing);
    if(removed !== null && !destination.addThing(removed)) {
      source.addThing(removed);
    }
  }

}

function changeAt(x, y, z, fromId, toId) {
  let tile = gameServer.world.getTileFromWorldPosition(new Position(x, y, z));
  let thing = tile.getItem(fromId);
  if(thing !== null) {
    thing.transform(toId);
  }
}

function effectAt(x, y, z, effect) {
  gameServer.world.sendMagicEffect(new Position(x, y, z), effect);
}

export function ovenLever(player, item) {

  /*
   * ovenLever
   * Shuffles the dirt piles by the ovens aside to open the passage and lays them back on the return
   */

  if(item.getId() === ITEM_ID.SWITCH_OFF) {
    item.transform(ITEM_ID.SWITCH_ON);
    moveAllItems(32623, 32189, 6, 32623, 32190, 6);
    moveAllItems(32623, 32188, 6, 32623, 32189, 6);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    item.transform(ITEM_ID.SWITCH_OFF);
    moveAllItems(32623, 32188, 6, 32622, 32189, 6);
    moveAllItems(32623, 32189, 6, 32623, 32188, 6);
    return true;
  }

  return false;

}

export function powerLever(player, item) {

  /*
   * powerLever
   * Opens the brick wall behind the power ring, then jams once the ring that keyed it has been spent
   */

  let markerTile = gameServer.world.getTileFromWorldPosition(new Position(32594, 32214, 6));
  let hasRing = markerTile.hasItem(ITEM_ID.POWER_RING);

  if(item.getId() === ITEM_ID.SWITCH_OFF) {

    if(!hasRing) {
      effectAt(32594, 32214, 6, CONST.EFFECT.MAGIC.POFF);
      return true;
    }

    item.transform(ITEM_ID.SWITCH_ON);
    deleteAt(32603, 32216, 6, ITEM_ID.WALL_1207);
    deleteAt(32604, 32216, 6, ITEM_ID.WALL_1208);
    moveAllItems(32603, 32216, 6, 32603, 32217, 6);
    moveAllItems(32604, 32216, 6, 32604, 32217, 6);
    moveAllItems(32593, 32216, 6, 32592, 32216, 6);
    moveAllItems(32594, 32216, 6, 32592, 32216, 6);
    deleteAt(32606, 32216, 6, ITEM_ID.WALL_1026);
    deleteAt(32607, 32216, 6, ITEM_ID.WALL_1026);
    changeAt(32601, 32216, 6, ITEM_ID.WALL_1026, ITEM_ID.WALL_1207);
    changeAt(32602, 32216, 6, ITEM_ID.WALL_1026, ITEM_ID.WALL_1208);
    createAt(32594, 32216, 6, ITEM_ID.WALL_1026);
    createAt(32593, 32216, 6, ITEM_ID.WALL_1026);
    createAt(32603, 32216, 6, ITEM_ID.WALL_1026);
    createAt(32604, 32216, 6, ITEM_ID.WALL_1026);
    deleteAt(32594, 32214, 6, ITEM_ID.POWER_RING);
    effectAt(32594, 32214, 6, CONST.EFFECT.MAGIC.GREEN_RINGS);
    return true;

  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {

    if(!hasRing) {
      effectAt(32594, 32214, 6, CONST.EFFECT.MAGIC.POFF);
      return true;
    }

    item.transform(ITEM_ID.SWITCH_OFF);
    deleteAt(32593, 32216, 6, ITEM_ID.WALL_1026);
    deleteAt(32594, 32216, 6, ITEM_ID.WALL_1026);
    changeAt(32601, 32216, 6, ITEM_ID.WALL_1207, ITEM_ID.WALL_1026);
    changeAt(32602, 32216, 6, ITEM_ID.WALL_1208, ITEM_ID.WALL_1026);
    changeAt(32603, 32216, 6, ITEM_ID.WALL_1026, ITEM_ID.WALL_1207);
    changeAt(32604, 32216, 6, ITEM_ID.WALL_1026, ITEM_ID.WALL_1208);
    createAt(32606, 32216, 6, ITEM_ID.WALL_1026);
    createAt(32607, 32216, 6, ITEM_ID.WALL_1026);
    deleteAt(32594, 32214, 6, ITEM_ID.POWER_RING);
    effectAt(32594, 32214, 6, CONST.EFFECT.MAGIC.GREEN_RINGS);
    return true;

  }

  return false;

}

export function burnLever(player, item) {

  /*
   * burnLever
   * Springs the camp's fire trap: the barrel and walls rearrange and fire fields flare up. Once
   * thrown the lever stays on and only sputters
   */

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    effectAt(32616, 32222, 5, CONST.EFFECT.MAGIC.POFF);
    return true;
  }

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let barrelTile = gameServer.world.getTileFromWorldPosition(new Position(32614, 32209, 5));

  if(barrelTile.hasItem(ITEM_ID.BARREL)) {
    deleteAt(32614, 32209, 5, ITEM_ID.BARREL);
    deleteAt(32614, 32208, 5, ITEM_ID.WALL_1025);
    moveAllItems(32614, 32209, 5, 32614, 32208, 5);
    createAt(32614, 32208, 5, ITEM_ID.BARREL);
    createAt(32614, 32209, 5, ITEM_ID.WALL_1025);
    deleteAt(32614, 32206, 5, ITEM_ID.STONE_1304);
    deleteAt(32614, 32205, 5, ITEM_ID.WALL_1025);
    createAt(32614, 32204, 5, ITEM_ID.STONE_1323);
    deleteAt(32614, 32221, 5, ITEM_ID.WALL_1025);
    deleteAt(32615, 32223, 5, ITEM_ID.MILL);
    createAt(32615, 32223, 5, ITEM_ID.STONE_1309);
    createAt(32615, 32221, 5, ITEM_ID.FIRE_FIELD_1487);
    createAt(32615, 32223, 5, ITEM_ID.FIRE_FIELD_1488);
    createAt(32613, 32220, 5, ITEM_ID.FIRE_FIELD_1487);
    effectAt(32613, 32220, 5, CONST.EFFECT.MAGIC.GREEN_RINGS);
    item.transform(ITEM_ID.SWITCH_ON);
    deleteAt(32613, 32220, 5, ITEM_ID.POWER_RING);
    createAt(32614, 32205, 5, ITEM_ID.STONE_1336);
    createAt(32614, 32206, 5, ITEM_ID.WALL_1025);
    effectAt(32615, 32224, 5, CONST.EFFECT.MAGIC.HITBYFIRE);
    effectAt(32614, 32224, 5, CONST.EFFECT.MAGIC.HITBYFIRE);
    return true;
  }

  moveAllItems(32614, 32209, 5, 32613, 32209, 5);
  deleteAt(32614, 32221, 5, ITEM_ID.WALL_1025);
  deleteAt(32615, 32223, 5, ITEM_ID.MILL);
  createAt(32615, 32223, 5, ITEM_ID.STONE_1309);
  createAt(32615, 32221, 5, ITEM_ID.FIRE_FIELD_1487);
  createAt(32615, 32223, 5, ITEM_ID.FIRE_FIELD_1488);
  createAt(32613, 32220, 5, ITEM_ID.FIRE_FIELD_1487);
  effectAt(32613, 32220, 5, CONST.EFFECT.MAGIC.GREEN_RINGS);
  createAt(32614, 32209, 5, ITEM_ID.WALL_1025);
  item.transform(ITEM_ID.SWITCH_ON);
  deleteAt(32613, 32220, 5, ITEM_ID.POWER_RING);
  return true;

}
