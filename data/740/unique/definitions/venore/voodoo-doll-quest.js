import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  MAGIC_LIGHT_WAND: 2162,
  VOODOO_DOLL: 2322
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the voodoo doll rewards: the magic light wand and the doll itself
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.VENORE_VOODOO_DOLL_MAGIC_LIGHT_WAND_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_VOODOO_DOLL_MAGIC_LIGHT_WAND_REWARD,
        { id: ITEM_ID.MAGIC_LIGHT_WAND }
      );
    case UNIQUE_ID.VENORE_VOODOO_DOLL_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_VOODOO_DOLL_REWARD,
        { id: ITEM_ID.VOODOO_DOLL }
      );
    default:
      return false;
  }

}
