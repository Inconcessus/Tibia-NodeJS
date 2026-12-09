import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ LETTER: 2597, SALMON: 2668 });

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ROOKGAARD_CAPTAIN_IGLUE_SALMON_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_CAPTAIN_IGLUE_SALMON_REWARD, { id: ITEM_ID.SALMON, count: 2 });
    case UNIQUE_ID.ROOKGAARD_CAPTAIN_IGLUE_LETTER_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_CAPTAIN_IGLUE_LETTER_REWARD, { id: ITEM_ID.LETTER, count: 2 });
    default:
      return false;
  }

}
