import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the battle axe, once per player
   */

  const BATTLE_AXE_ID = 2378;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_BATTLE_AXE_REWARD,
    { id: BATTLE_AXE_ID }
  );

}
