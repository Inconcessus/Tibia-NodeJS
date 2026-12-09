import { ISLE_OF_KINGS } from "#data/player-storage/quests/isle-of-kings.js";

export const use = function(player) {

  /*
   * use
   * The catacombs of the White Raven Monastery only open for whoever promised Costello to go and
   * look for his lost brother
   */

  return ISLE_OF_KINGS.hasCatacombAccess(player);

}
