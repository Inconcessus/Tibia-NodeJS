import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the blood herb, once per player
   */

  const BLOOD_HERB_ID = 2798;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.VENORE_BLOOD_HERB_REWARD,
    { id: BLOOD_HERB_ID }
  );

}
