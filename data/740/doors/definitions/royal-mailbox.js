import { POSTMAN } from "#data/player-storage/quests/postman.js";

export const use = function(player) {

  /*
   * use
   * The door to a royal mailbox opens only for an archpostman, the guild's highest rank
   */

  return POSTMAN.isArchpostman(player);

}
