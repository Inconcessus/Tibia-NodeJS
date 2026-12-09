import { ISLE_OF_KINGS } from "#data/player-storage/quests/isle-of-kings.js";
import { Player } from "#player/player.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Opens the warded doors to the catacombs for whoever steps here, granting the same access
   * Costello would, without regard for whether brother Fugio's diary was ever returned
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  ISLE_OF_KINGS.openCatacombs(creature);

  return true;

}
