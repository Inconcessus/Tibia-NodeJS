import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the six small rubies, once per player
   */

  const SMALL_RUBY = 2147;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_SIX_RUBIES_QUEST,
    { id: SMALL_RUBY, count: 6 }
  );

}
