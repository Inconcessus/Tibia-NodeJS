import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the iron hammer, once per player
   */

  const IRON_HAMMER_ID = 2422;

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_IRON_HAMMER_REWARD, { id: IRON_HAMMER_ID });

}
