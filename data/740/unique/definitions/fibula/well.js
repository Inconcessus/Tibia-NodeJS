export default function(player, item) {

  /*
   * well
   * Climbs the player down the well to the ladder below its east half
   */

  let position = item.getPosition();

  // The west half (1368) lies beside the shaft rather than over it
  if(item.getId() === 1368) {
    position = position.east();
  }

  return gameServer.world.creatureHandler.teleportCreature(player, position.down());

}
