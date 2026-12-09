import { ISLE_OF_KINGS } from "#data/player-storage/quests/isle-of-kings.js";
import { Player } from "#player/player.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Brands whoever steps into the monks' restricted chambers a trespasser, so Costello and the
   * other brothers will only deal with them again once they have pleaded for absolution
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  ISLE_OF_KINGS.markIntruder(creature);

  return true;

}
