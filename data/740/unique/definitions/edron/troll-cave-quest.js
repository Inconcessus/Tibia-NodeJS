import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  GARLIC_NECKLACE: 2199,
  BRASS_LEGS: 2478
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the troll cave rewards: the brass legs and the garlic necklace
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_TROLL_CAVE_BRASS_LEGS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_TROLL_CAVE_BRASS_LEGS_REWARD,
        { id: ITEM_ID.BRASS_LEGS }
      );
    case UNIQUE_ID.EDRON_TROLL_CAVE_GARLIC_NECKLACE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_TROLL_CAVE_GARLIC_NECKLACE_REWARD,
        { id: ITEM_ID.GARLIC_NECKLACE }
      );
    default:
      return false;
  }

}
