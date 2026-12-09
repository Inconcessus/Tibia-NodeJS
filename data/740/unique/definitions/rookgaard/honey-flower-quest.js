import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const HONEY_FLOWER_ID = 2103;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_HONEY_FLOWER_REWARD, { id: HONEY_FLOWER_ID });

}
