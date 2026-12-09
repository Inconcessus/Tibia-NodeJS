import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

// Every lever must be thrown on for the teleporter to carry a visitor through
const LEVER_POSITIONS = [
  new Position(33320, 32682, 1),
  new Position(33349, 32680, 1),
  new Position(33358, 32701, 1),
  new Position(33338, 32702, 1),
  new Position(33305, 32734, 1),
  new Position(33382, 32786, 1),
  new Position(33368, 32763, 1),
  new Position(33357, 32749, 1)
];

const allLeversOn = function() {

  /*
   * allLeversOn
   * Returns true only when every lever in the tomb is thrown to its on position
   */

  const SWITCH_ON = 1946;

  for(let position of LEVER_POSITIONS) {
    if(!gameServer.world.getTileFromWorldPosition(position).hasItem(SWITCH_ON)) {
      return false;
    }
  }

  return true;

};

export function teleport(trigger, creature) {

  /*
   * teleport
   * Carries a visitor to the teleporter's destination once every lever is on, and otherwise drops
   * them five tiles north so they are turned back
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = trigger.getDestination();

  if(!allLeversOn()) {
    let here = trigger.getPosition();
    destination = new Position(here.x, here.y - 1, here.z);
  }

  if(destination === null) {
    return false;
  }

  return gameServer.world.creatureHandler.teleportCreature(creature, destination);

}
