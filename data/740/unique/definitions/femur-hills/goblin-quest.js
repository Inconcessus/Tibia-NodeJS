import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  POWER_RING: 2166,
  BRONZE_AMULET: 2172
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Femur Hills goblin rewards: the power ring and the bronze amulet
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.FEMUR_HILLS_GOBLIN_POWER_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.FEMUR_HILLS_GOBLIN_POWER_RING_REWARD,
        { id: ITEM_ID.POWER_RING }
      );
    case UNIQUE_ID.FEMUR_HILLS_GOBLIN_BRONZE_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.FEMUR_HILLS_GOBLIN_BRONZE_AMULET_REWARD,
        { id: ITEM_ID.BRONZE_AMULET }
      );
    default:
      return false;
  }

}
