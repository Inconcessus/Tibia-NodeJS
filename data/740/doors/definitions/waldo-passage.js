import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

export const use = function(player) {

  /*
   * use
   * The door to the passage under the trolls' mountain opens for whoever Kevin sent after Waldo,
   * and stays open thereafter: finding him does not shut the searcher back out
   */

  return POSTMAN.getMission(player, MISSION.WALDO_SEARCH) >= STAGE.STARTED;

}
