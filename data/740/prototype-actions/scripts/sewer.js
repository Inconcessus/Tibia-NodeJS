export default function useSewerGrate(player, item, tile, index) {

  // Teleport the player down a floor into the sewers
  gameServer.world.creatureHandler.teleportCreature(player, tile.getPosition().down());

  return true;

}
