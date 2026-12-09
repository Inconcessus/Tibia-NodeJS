import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  SMALL_DIAMOND: 2145,
  DRAGON_NECKLACE: 2201,
  RING_OF_HEALING: 2214,
  FIRE_AXE: 2432
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the fire axe rewards: the supply bag and the fire axe itself
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_FIRE_AXE_SUPPLY_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_FIRE_AXE_SUPPLY_BAG_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.RING_OF_HEALING },
            { id: ITEM_ID.DRAGON_NECKLACE },
            { id: ITEM_ID.SMALL_DIAMOND, count: 7 }
          ]
        }
      );
    case UNIQUE_ID.EDRON_FIRE_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_FIRE_AXE_REWARD,
        { id: ITEM_ID.FIRE_AXE }
      );
    default:
      return false;
  }

}
