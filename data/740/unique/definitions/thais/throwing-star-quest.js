import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the ten throwing stars, once per player
   */

  const THROWING_STAR_ID = 2399;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_THROWING_STAR_QUEST,
    { id: THROWING_STAR_ID, count: 10 }
  );

}
