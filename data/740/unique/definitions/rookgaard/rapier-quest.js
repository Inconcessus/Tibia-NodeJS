import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const RAPIER_ID = 2384;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_RAPIER_REWARD, { id: RAPIER_ID });

}
