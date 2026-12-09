import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the cyclops quest small diamond, once per player
   */

  const SMALL_DIAMOND_ID = 2145;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_CYCLOPS_QUEST,
    { id: SMALL_DIAMOND_ID }
  );

}
