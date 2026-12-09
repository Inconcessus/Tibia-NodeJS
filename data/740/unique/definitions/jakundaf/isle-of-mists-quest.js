import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const SMALL_EMERALD = 2149;

export default function onUse(player, item) {

  /*
   * onUse
   * Hands over the two small emeralds kept in the Isle of the Mists reward box. The island's book
   * remains a separate map item in the nearby drawer/bookcase
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_ISLE_OF_MISTS_EMERALDS_REWARD,
    { id: SMALL_EMERALD, count: 2 }
  );

}
