import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the crusader helmet, once per player
   */

  const CRUSADER_HELMET_ID = 2497;

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_CRUSADER_HELMET_REWARD, { id: CRUSADER_HELMET_ID });

}
