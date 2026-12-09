import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the scale armor, once per player
   */

  const SCALE_ARMOR_ID = 2483;

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_SCALE_ARMOR_REWARD, { id: SCALE_ARMOR_ID });

}
