import { Player } from "#player/player.js";

const SWITCH_OFF = 1945;
const SWITCH_ON = 1946;

// A switch falls back off on its own four minutes after it is thrown
const RESET_SECONDS = 240;

const reset = function(position) {

  /*
   * reset
   * Throws the switch at the position back off once its timer runs out, if it is still on
   */

  let tile = gameServer.world.getTileFromWorldPosition(position);

  let item = tile.getItem(SWITCH_ON);

  if(item === null) {
    return;
  }

  item.transform(SWITCH_OFF);

};

export function use(player, item) {

  /*
   * use
   * Throws a switch on and queues it to fall back off after four minutes. A thrown switch cannot be
   * pulled back by hand: only its own timer turns it off again
   */

  if(!(player instanceof Player)) {
    return false;
  }

  // Already on: the timer alone brings it back, a hand cannot
  if(item.getId() !== SWITCH_OFF) {
    return false;
  }

  let position = item.getPosition();

  item.transform(SWITCH_ON);
  gameServer.world.eventQueue.addEventSeconds(reset.bind(null, position), RESET_SECONDS);

  return true;

}
