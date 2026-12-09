import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function useDermotPresentChest(player, chest) {

  /*
   * useDermotPresentChest
   * Holds Dermot's present for whoever Kevin sent, and hands it over once
   */

  const PRESENT = 2331;

  return gameServer.world.questSystem.claimQuestReward(player, chest, PLAYER_STORAGE.POSTMAN_DERMOT_PRESENT_TAKEN, { id: PRESENT });

}
