import { Player } from "#player/player.js";

export default function onTeleport(trigger, creature) {

  /*
   * onTeleport
   * Carries the creature to where the pad leads and lets a player remember it as their temple
   */

  let destination = trigger.getDestination();

  if(!gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination)) {
    return;
  }

  if(!(creature instanceof Player)) {
    return;
  }

  creature.setTemplePosition(destination);

}
