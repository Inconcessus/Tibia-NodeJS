import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  STEALTH_RING: 2165,
  PROTECTION_AMULET: 2200
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Black Pyramid rewards: the protection amulet and the stealth ring
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.DARASHIA_BLACK_PYRAMID_PROTECTION_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.DARASHIA_BLACK_PYRAMID_PROTECTION_AMULET_REWARD,
        { id: ITEM_ID.PROTECTION_AMULET }
      );
    case UNIQUE_ID.DARASHIA_BLACK_PYRAMID_STEALTH_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.DARASHIA_BLACK_PYRAMID_STEALTH_RING_REWARD,
        { id: ITEM_ID.STEALTH_RING }
      );
    default:
      return false;
  }

}
