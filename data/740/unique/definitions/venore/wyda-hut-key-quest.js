import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the silver key to Wyda's hut, once per player
   */

  const SILVER_KEY_ID = 2088;
  const KEY_ACTION_ID = 5000;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.VENORE_WYDA_HUT_KEY_REWARD,
    { id: SILVER_KEY_ID, actionId: KEY_ACTION_ID }
  );

}
