import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  COPPER_KEY: 2089,
  COOKIES: 2687
});

const KEY_ACTION_ID = Object.freeze({ FIRST: 3800, SECOND: 3801, THIRD: 3802 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the emperor cookies rewards: the three keyed chests and the cookie bag
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3800_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_EMPEROR_COOKIES_KEY_3800_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID.FIRST });
    case UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3801_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_EMPEROR_COOKIES_KEY_3801_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID.SECOND }, { id: ITEM_ID.COOKIES, count: 7 }, { id: ITEM_ID.COOKIES, count: 20 } ] }
      );
    case UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3802_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_EMPEROR_COOKIES_KEY_3802_REWARD, { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID.THIRD });
    default:
      return false;
  }

}
