import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

export const use = function(player) {

  /*
   * use
   * The doors of either fortress that open only for those sworn to the Efreet
   */

  return DJINN_WAR.serves(player, FACTION.EFREET);

}
