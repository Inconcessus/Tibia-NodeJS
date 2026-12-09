import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({ SWITCH_OFF: 1945, SWITCH_ON: 1946, LEFT_WATER: 508, RIGHT_WATER: 509, BRIDGE: 1284 });
const LEFT_POSITION = new Position(32100, 32205, 7);
const RIGHT_POSITION = new Position(32101, 32205, 7);
const LEFT_SAFE_POSITION = new Position(32099, 32205, 7);
const RIGHT_SAFE_POSITION = new Position(32102, 32205, 7);

function moveItems(source, destination) {

  for(let item of Array.from(source.getItems())) {

    if(!item.isMoveable()) {
      continue;
    }

    let removed = source.removeThing(item);

    if(removed !== null && !destination.addThing(removed)) {
      source.addThing(removed);
    }

  }

}

export default function(player, item) {

  let leftTile = gameServer.world.getTileFromWorldPosition(LEFT_POSITION);
  let rightTile = gameServer.world.getTileFromWorldPosition(RIGHT_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && leftTile.getId() === ITEM_ID.LEFT_WATER && rightTile.getId() === ITEM_ID.RIGHT_WATER) {
    leftTile.replace(ITEM_ID.BRIDGE);
    rightTile.replace(ITEM_ID.BRIDGE);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && leftTile.getId() === ITEM_ID.BRIDGE && rightTile.getId() === ITEM_ID.BRIDGE) {
    let leftSafeTile = gameServer.world.getTileFromWorldPosition(LEFT_SAFE_POSITION);
    let rightSafeTile = gameServer.world.getTileFromWorldPosition(RIGHT_SAFE_POSITION);

    leftTile.replace(ITEM_ID.LEFT_WATER);
    rightTile.replace(ITEM_ID.RIGHT_WATER);

    for(let creature of leftTile.getCreatures()) {
      gameServer.world.creatureHandler.teleportCreature(creature, LEFT_SAFE_POSITION);
    }
    moveItems(leftTile, leftSafeTile);

    for(let creature of rightTile.getCreatures()) {
      gameServer.world.creatureHandler.teleportCreature(creature, RIGHT_SAFE_POSITION);
    }
    moveItems(rightTile, rightSafeTile);

    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;
}
