import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const SWITCH_ON = 1946;

// Every lever in the chamber must be thrown on for the teleporter to carry a visitor through
const LEVER_POSITIONS = [
  new Position(33028, 32588, 2),
  new Position(33006, 32563, 2),
  new Position(33027, 32530, 2),
  new Position(33036, 32507, 2),
  new Position(33055, 32487, 2),
  new Position(33077, 32507, 2),
  new Position(33089, 32514, 2),
  new Position(33104, 32514, 2),
  new Position(33130, 32489, 2),
  new Position(33147, 32524, 2),
  new Position(33123, 32599, 2)
];

const allLeversOn = function() {

  /*
   * allLeversOn
   * Returns true only when every lever in the chamber is thrown to its on position
   */

  for(let position of LEVER_POSITIONS) {

    let tile = gameServer.world.getTileFromWorldPosition(position);

    if(!tile.hasItem(SWITCH_ON)) {
      return false;
    }

  }

  return true;

};

export function teleport(trigger, creature) {

  /*
   * teleport
   * Carries a visitor to the teleporter's destination once every lever is on, and otherwise drops
   * them two tiles west so they are turned back
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = trigger.getDestination();

  if(!allLeversOn()) {
    let here = trigger.getPosition();
    destination = new Position(here.x - 2, here.y, here.z);
  }

  if(destination === null) {
    return false;
  }

  return gameServer.world.creatureHandler.teleportCreature(creature, destination);

}
