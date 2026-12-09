import { Position } from "#core/position.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  WALL: 1025,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BAG: 1987,
  SMALL_SAPPHIRE: 2146,
  GARLIC_NECKLACE: 2199,
  DWARVEN_RING: 2213
});

const GATE_POSITION = new Position(32566, 32119, 8);

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.JAKUNDAF_DESERT_TRIANGLE_TOWER:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.JAKUNDAF_DESERT_TRIANGLE_TOWER,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.GARLIC_NECKLACE }, { id: ITEM_ID.DWARVEN_RING }, { id: ITEM_ID.SMALL_SAPPHIRE, count: 2 } ] }
      );
    case UNIQUE_ID.JAKUNDAF_TRIANGLE_TOWER_LEVER:
      break;
    default:
      return false;
  }

  let gateTile = gameServer.world.getTileFromWorldPosition(GATE_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && gateTile.hasItem(ITEM_ID.WALL)) {
    if(!gateTile.removeItem(ITEM_ID.WALL, 1)) {
      return false;
    }

    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !gateTile.hasItem(ITEM_ID.WALL)) {
    if(!gateTile.addItem(ITEM_ID.WALL, 1)) {
      return false;
    }

    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
