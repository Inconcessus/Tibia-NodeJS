import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ SWITCH_OFF: 1945, SWITCH_ON: 1946 });

// The lower lever throws left to right (1945 to 1946) to lift; the upper one throws right to left
// (1946 to 1945) to lower. Each keeps its own fixed direction; they do not toggle
const ELEVATORS = new Map([
  [ UNIQUE_ID.KAZORDOON_ELEVATOR_LEVER_UP, { platform: new Position(32636, 31881, 13), destination: new Position(32636, 31881, 8), switchTo: ITEM_ID.SWITCH_ON } ],
  [ UNIQUE_ID.KAZORDOON_ELEVATOR_LEVER_DOWN, { platform: new Position(32636, 31881, 8), destination: new Position(32636, 31881, 13), switchTo: ITEM_ID.SWITCH_OFF } ]
]);

export default function useLever(player, item) {

  /*
   * useLever
   * The elevator only answers whoever stands on its platform, carrying them to the far end
   */

  let elevator = ELEVATORS.get(item.getUniqueId());

  if(!player.getPosition().equals(elevator.platform)) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreatureEffect(player, elevator.destination)) {
    return false;
  }

  item.transform(elevator.switchTo);

  return true;

}
