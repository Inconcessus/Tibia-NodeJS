import { Position } from "#core/position.js";

const SWITCH_OFF = 1945;
const SWITCH_ON = 1946;

const COMBINATION = [
  { position: new Position(32802, 31584, 14), id: SWITCH_OFF },
  { position: new Position(32803, 31584, 14), id: SWITCH_ON },
  { position: new Position(32804, 31584, 14), id: SWITCH_OFF },
  { position: new Position(32805, 31584, 14), id: SWITCH_ON }
];

function matchesSwitch(entry) {

  /*
   * matchesSwitch
   * True when the switch on the entry's tile currently reads the required identifier
   */

  return gameServer.world.getTileFromWorldPosition(entry.position).hasItem(entry.id);

}

export default function onTeleport(trigger, creature) {

  /*
   * onTeleport
   * Carries a visitor through while the four switches read off, on, off, on, and turns the rest away
   */

  const REJECT_POSITION = new Position(32803, 31587, 14);

  if(!COMBINATION.every(matchesSwitch)) {
    gameServer.world.creatureHandler.teleportCreatureEffect(creature, REJECT_POSITION);
    return;
  }

  let destination = trigger.getDestination();

  if(destination === null) {
    return;
  }

  gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination);

}
