import { ITEM, REWARD } from "#data/player-storage/quests/isle-of-kings.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the family brooch, once per player
   */

  return gameServer.world.questSystem.claimQuestReward(player, item, REWARD.FAMILY_BROOCH, { id: ITEM.FAMILY_BROOCH });

}
