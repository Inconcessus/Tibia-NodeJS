import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  SMALL_DIAMOND: 2145,
  SMALL_SAPPHIRE: 2146,
  DWARVEN_RING: 2213
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Mount Sternum treasure bag: a sapphire, a diamond and a dwarven ring
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_MOUNT_STERNUM_TREASURE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MOUNT_STERNUM_TREASURE_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.SMALL_SAPPHIRE },
            { id: ITEM_ID.SMALL_DIAMOND },
            { id: ITEM_ID.DWARVEN_RING }
          ]
        }
      );
    default:
      return false;
  }

}
