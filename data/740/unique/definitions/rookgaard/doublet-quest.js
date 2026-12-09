import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const DOUBLET_ID = 2485;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_DOUBLET_REWARD, { id: DOUBLET_ID });

}
