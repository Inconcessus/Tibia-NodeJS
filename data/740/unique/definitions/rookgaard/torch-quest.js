import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const TORCH_ID = 2050;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_TORCH_REWARD, { id: TORCH_ID });

}
