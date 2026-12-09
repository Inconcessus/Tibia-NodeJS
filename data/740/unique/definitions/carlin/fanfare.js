import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  FANFARE: 2076,
  BONE_KEY: 2092
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the fanfare rewards: the bone key and the fanfare itself
   */

  const BONE_KEY_ACTION_ID = 3520;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.CARLIN_FANFARE_BONE_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_FANFARE_BONE_KEY_REWARD,
        { id: ITEM_ID.BONE_KEY, actionId: BONE_KEY_ACTION_ID }
      );
    case UNIQUE_ID.CARLIN_FANFARE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.CARLIN_FANFARE_REWARD,
        { id: ITEM_ID.FANFARE }
      );
    default:
      return false;
  }

}
