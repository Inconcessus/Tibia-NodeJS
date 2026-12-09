import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SILVER_KEY: 2088,
  CROWN_ARMOR: 2487,
  CROWN_SHIELD: 2519
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the black knight rewards: the two silver keys, the crown armor and the crown shield
   */

  const KEY_ACTION_ID = 5010;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.VENORE_BLACK_KNIGHT_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_BLACK_KNIGHT_KEY_REWARD,
        { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID }
      );
    case UNIQUE_ID.VENORE_BLACK_KNIGHT_KEY_REWARD_2:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_BLACK_KNIGHT_KEY_REWARD_2,
        { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID }
      );
    case UNIQUE_ID.VENORE_BLACK_KNIGHT_CROWN_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_BLACK_KNIGHT_CROWN_ARMOR_REWARD,
        { id: ITEM_ID.CROWN_ARMOR }
      );
    case UNIQUE_ID.VENORE_BLACK_KNIGHT_CROWN_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_BLACK_KNIGHT_CROWN_SHIELD_REWARD,
        { id: ITEM_ID.CROWN_SHIELD }
      );
    default:
      return false;
  }

}
