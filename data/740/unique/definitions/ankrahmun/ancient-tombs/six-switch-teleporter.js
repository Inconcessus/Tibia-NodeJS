import { Position } from "#core/position.js";

const SWITCH_ON = 1946;

// Every switch must be thrown on for the teleporter to carry a visitor through
const SWITCH_POSITIONS = [
  new Position(33176, 32880, 4),
  new Position(33182, 32880, 4),
  new Position(33183, 32884, 4),
  new Position(33175, 32884, 4),
  new Position(33176, 32889, 4),
  new Position(33181, 32889, 4)
];

const allSwitchesOn = function() {

  /*
   * allSwitchesOn
   * Returns true only when every switch in the chamber is thrown to its on position
   */

  for(let position of SWITCH_POSITIONS) {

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
   * Carries a visitor through once every switch is on, and otherwise drops them six tiles north
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = trigger.getDestination();

  if(!allSwitchesOn()) {
    let here = trigger.getPosition();
    destination = new Position(here.x, here.y - 1, here.z);
  }

  return gameServer.world.creatureHandler.teleportCreature(creature, destination);

}
