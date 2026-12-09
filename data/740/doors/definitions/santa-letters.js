import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

export const use = function(player) {

  /*
   * use
   * The lower-left door in Kevin's back room opens for whoever he sent to Santa with the letters,
   * and stays open thereafter
   */

  return POSTMAN.getMission(player, MISSION.SANTA_LETTERS) >= STAGE.STARTED;

}
