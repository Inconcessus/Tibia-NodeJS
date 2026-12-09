import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  SILVER_KEY: 2088,
  COPPER_KEY: 2089,
  GOLDEN_KEY: 2091,
  RED_GEM: 2156,
  BRIGHT_SWORD: 2407
});

const KEY_ACTION_ID = Object.freeze({ FIRST: 3301, SECOND: 3302, THIRD: 3303, FOURTH: 3304 });

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.OUTLAW_CAMP_COPPER_KEY_3301_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.OUTLAW_CAMP_COPPER_KEY_3301_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID.FIRST });
    case UNIQUE_ID.OUTLAW_CAMP_SILVER_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.OUTLAW_CAMP_SILVER_KEY_REWARD, { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID.SECOND });
    case UNIQUE_ID.OUTLAW_CAMP_COPPER_KEY_3303_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.OUTLAW_CAMP_COPPER_KEY_3303_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID.THIRD });
    case UNIQUE_ID.OUTLAW_CAMP_GOLDEN_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.OUTLAW_CAMP_GOLDEN_KEY_REWARD, { id: ITEM_ID.GOLDEN_KEY, actionId: KEY_ACTION_ID.FOURTH });
    case UNIQUE_ID.OUTLAW_CAMP_BRIGHT_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.OUTLAW_CAMP_BRIGHT_SWORD_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.BRIGHT_SWORD }, { id: ITEM_ID.RED_GEM } ] }
      );
    default:
      return false;
  }

}
