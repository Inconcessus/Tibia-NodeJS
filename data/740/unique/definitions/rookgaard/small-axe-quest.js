import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const SMALL_AXE_ID = 2559;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_SMALL_AXE_REWARD, { id: SMALL_AXE_ID });

}
