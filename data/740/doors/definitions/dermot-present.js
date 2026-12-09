import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

export const use = function(player) {

  /*
   * use
   * The door in Kevin's back room opens once Kevin has sent the player after Dermot's present, and
   * stays open thereafter: having delivered it does not shut the applicant back out
   */

  return POSTMAN.getMission(player, MISSION.DERMOT_PRESENT) >= STAGE.STARTED;

}
