import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";
import { Position } from "#core/position.js";

const ITEM_ID = Object.freeze({
  SILVER_KEY: 2088,
  KATANA: 2412,
  VIKING_HELMET: 2473,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

const KEY_ACTION_ID = 4603;

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case  UNIQUE_ID.ROOKGAARD_KATANA_LEVER:
      return unlockDoor(player, item);
    case UNIQUE_ID.ROOKGAARD_KATANA_VIKING_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_KATANA_VIKING_HELMET_REWARD, { id: ITEM_ID.VIKING_HELMET });
    case UNIQUE_ID.ROOKGAARD_KATANA_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_KATANA_REWARD, { id: ITEM_ID.KATANA });
    case UNIQUE_ID.ROOKGAARD_KATANA_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_KATANA_KEY_REWARD, { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID });
    default:
      return false;
  }

}

function unlockDoor(player, item) {

  let tile = gameServer.world.getTileFromWorldPosition(new Position(32177, 32148, 4));

  if(item.getId() === ITEM_ID.SWITCH_ON && tile.hasItem(1209)) {
    tile.getItem(1209).transform(1211);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(1211)) {
    tile.getItem(1211).transform(1209);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  return false;
}
