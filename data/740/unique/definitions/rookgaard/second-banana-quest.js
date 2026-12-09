import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const BANANA_ID = 2676;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_SECOND_BANANA_REWARD, { id: BANANA_ID });

}
