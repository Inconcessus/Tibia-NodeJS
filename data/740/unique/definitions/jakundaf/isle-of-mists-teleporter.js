import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { VOCATION } from "#player/vocation.js";

export default function onTeleport(trigger, creature) {

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = new Position(32836, 32294, 8);

  // getBaseVocation includes both druids and promoted elder druids
  if(creature.getVocation().getBaseVocation() === VOCATION.DRUID) {
    destination = trigger.getDestination();
  }

  if(destination === null) {
    return false;
  }

  return gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination);

}
