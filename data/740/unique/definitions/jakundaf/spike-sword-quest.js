import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const SPIKE_SWORD_ID = 2383;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_DESERT_SPIKE_SWORD,
    { id: SPIKE_SWORD_ID }
  );

}
