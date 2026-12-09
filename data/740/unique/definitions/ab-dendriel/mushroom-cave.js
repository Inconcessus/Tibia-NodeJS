import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the white mushroom hidden in the cave, once per player
   */

  const WHITE_MUSHROOM_ID = 2787;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.AB_DENDRIEL_MUSHROOM_CAVE,
    { id: WHITE_MUSHROOM_ID }
  );

}
