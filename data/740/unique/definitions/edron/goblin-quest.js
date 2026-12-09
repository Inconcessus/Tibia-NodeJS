import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SILVER_AMULET: 2170,
  STEEL_SHIELD: 2509
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Edron goblin rewards: the steel shield and the silver amulet
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_GOBLIN_STEEL_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_GOBLIN_STEEL_SHIELD_REWARD,
        { id: ITEM_ID.STEEL_SHIELD }
      );
    case UNIQUE_ID.EDRON_GOBLIN_SILVER_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_GOBLIN_SILVER_AMULET_REWARD,
        { id: ITEM_ID.SILVER_AMULET }
      );
    default:
      return false;
  }

}
