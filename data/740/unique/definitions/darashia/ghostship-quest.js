import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the ghostship plate armor, once per player
   */

  const PLATE_ARMOR_ID = 2463;

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.DARASHIA_GHOSTSHIP_PLATE_ARMOR_REWARD, { id: PLATE_ARMOR_ID });

}
