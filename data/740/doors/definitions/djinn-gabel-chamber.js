import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

export const use = function(player) {

  /*
   * use
   * Gabel's bedchamber only lets in the Efreet servant sent to swap his sleeping lamp
   */

  return DJINN_WAR.hasLampMission(player, FACTION.EFREET);

}
