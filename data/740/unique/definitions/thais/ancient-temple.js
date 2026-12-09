import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SILVER_KEY: 2088,
  GARLIC_NECKLACE: 2199,
  CLUB_RING: 2209
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the ancient temple rewards: the silver key, the garlic necklace and the club ring
   */

  const SILVER_KEY_ACTION_ID = 3600;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_ANCIENT_TEMPLE_KEY_3600_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_ANCIENT_TEMPLE_KEY_3600_REWARD,
        { id: ITEM_ID.SILVER_KEY, actionId: SILVER_KEY_ACTION_ID }
      );
    case UNIQUE_ID.THAIS_ANCIENT_TEMPLE_GARLIC_NECKLACE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_ANCIENT_TEMPLE_GARLIC_NECKLACE_REWARD,
        { id: ITEM_ID.GARLIC_NECKLACE }
      );
    case UNIQUE_ID.THAIS_ANCIENT_TEMPLE_CLUB_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_ANCIENT_TEMPLE_CLUB_RING_REWARD,
        { id: ITEM_ID.CLUB_RING }
      );
    default:
      return false;
  }

}
