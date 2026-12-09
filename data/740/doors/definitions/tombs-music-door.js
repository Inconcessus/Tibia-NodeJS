import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export const use = function(player) {

  /*
   * use
   * The sealed door opens only for whoever has played the tomb's melody in the right order
   */

  return player.storage.getStorage(PLAYER_STORAGE.ANKRAHMUN_TOMBS_MUSIC) !== null;

};
