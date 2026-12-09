import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export const use = function(player) {

  /*
   * use
   * The door behind the magician hats opens for whoever turned up the stuffed rabbit themselves
   */

  return player.storage.getStorage(PLAYER_STORAGE.ANKRAHMUN_MAGIC_HAT_BUNNY) !== null;

}
