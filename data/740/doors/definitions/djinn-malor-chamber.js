import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

export const use = function(player) {

  /*
   * use
   * Malor's bedchamber only lets in the Marid servant sent to swap his sleeping lamp
   */

  return DJINN_WAR.hasLampMission(player, FACTION.MARID);

}
