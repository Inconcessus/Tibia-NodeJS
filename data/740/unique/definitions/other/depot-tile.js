import { Player } from "#player/player.js";

export default function onEnter(tile, creature) {

  /*
   * onEnter
   * Tells a player stepping up to a depot locker how many items their depot holds
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let count = creature.getDepot().getNumberOfItemsTotal();

  if(count === 1) {
    creature.sendCancelMessage("Your depot contains 1 item.");
    return true;
  }

  creature.sendCancelMessage(`Your depot contains ${count} items.`);

  return true;

}
