import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const COMBAT_KNIFE_ID = 2404;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_COMBAT_KNIFE_REWARD, { id: COMBAT_KNIFE_ID });

}
