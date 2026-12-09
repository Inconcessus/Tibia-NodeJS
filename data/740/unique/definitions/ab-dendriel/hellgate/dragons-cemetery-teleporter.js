import { Position } from "#core/position.js";
import { Player } from "#player/player.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onTeleport(trigger, creature) {

  /*
   * onTeleport
   * Carries a visitor through only while a dragonfetish lies in the coal basin, and turns the rest away
   */

  const DRAGONFETISH = 2319;
  const BASIN_POSITION = new Position(32816, 31601, 6);

  if(!(creature instanceof Player)) {
    return;
  }

  let basin = gameServer.world.getTileFromWorldPosition(BASIN_POSITION);

  if(!basin.hasItem(DRAGONFETISH)) {
    let here = trigger.getPosition();
    let destination = new Position(here.x + 3, here.y, here.z);
    gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination);
    return;
  }

  let destination = trigger.getDestination();

  if(destination === null) {
    return;
  }

  if(!gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination)) {
    return;
  }

  // The offering is spent, so the old dragonlord may hand out another fetish
  if(basin.removeItem(DRAGONFETISH)) {
    creature.removeStorage(PLAYER_STORAGE.DRAGONS_CEMETERY_DRAGONFETISH);
  }

}
