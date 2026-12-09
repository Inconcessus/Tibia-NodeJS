import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SCROLL: 1949,
  GOLD_COIN: 2148,
  STEEL_HELMET: 2457
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the steel helmet chest rewards: the gold, the helmet and the horned fox's scroll
   */

  const SCROLL_CONTENT = "Looks like the fox is out!\nMore luck next time!\nSigned:\nthe horned fox";

  switch(item.getUniqueId()) {
    case UNIQUE_ID.KAZORDOON_STEEL_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_STEEL_HELMET_REWARD,
        { id: ITEM_ID.GOLD_COIN, count: 47 }
      );
    case UNIQUE_ID.KAZORDOON_STEEL_HELMET_GOLD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_STEEL_HELMET_GOLD_REWARD,
        { id: ITEM_ID.GOLD_COIN, count: 56 }
      );
    case UNIQUE_ID.KAZORDOON_STEEL_HELMET_STEEL_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_STEEL_HELMET_STEEL_HELMET_REWARD,
        { id: ITEM_ID.STEEL_HELMET }
      );
    case UNIQUE_ID.KAZORDOON_STEEL_HELMET_SCROLL_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_STEEL_HELMET_SCROLL_REWARD,
        { id: ITEM_ID.SCROLL, content: SCROLL_CONTENT }
      );
    default:
      return false;
  }

}
