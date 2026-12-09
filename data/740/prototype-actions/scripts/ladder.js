export default function(player, item, tile, index) {

  /*
   * onUse
   * Callback fired when a ladder is used
   */

  gameServer.world.creatureHandler.teleportCreature(player, tile.getPosition().ladder());

  return true;

}
