import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BARRIER: 1304,
  BAG: 1987,
  SILVER_KEY: 2088,
  GOLD_COIN: 2148,
  CHAIN_ARMOR: 2464,
  BRASS_HELMET: 2460,
  ARROW: 2544
});

const KEY_ACTION_ID = 4601;
const BARRIER_POSITION = new Position(32145, 32101, 4);

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ROOKGAARD_BEAR_ROOM_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_BEAR_ROOM_KEY_REWARD, { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID });
    case UNIQUE_ID.ROOKGAARD_BEAR_ROOM_CHAIN_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_BEAR_ROOM_CHAIN_ARMOR_REWARD, { id: ITEM_ID.CHAIN_ARMOR });
    case UNIQUE_ID.ROOKGAARD_BEAR_ROOM_BRASS_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_BEAR_ROOM_BRASS_HELMET_REWARD, { id: ITEM_ID.BRASS_HELMET });
    case UNIQUE_ID.ROOKGAARD_BEAR_ROOM_AMMUNITION_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_BEAR_ROOM_AMMUNITION_REWARD, { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.ARROW, count: 12 }, { id: ITEM_ID.GOLD_COIN, count: 40 } ] });
    case UNIQUE_ID.ROOKGAARD_BEAR_ROOM_LEVER:
      break;
    default:
      return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(BARRIER_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(ITEM_ID.BARRIER)) {
    tile.removeItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(ITEM_ID.BARRIER)) {
    tile.addItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
