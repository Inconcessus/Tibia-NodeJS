import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export const use = function(player) {

  /*
   * use
   * The door into the lever room stays sealed for whoever has already left through the reward room
   */

  return player.storage.getStorage(PLAYER_STORAGE.EDRON_ANNIHILATOR_COMPLETED) === null;

};
