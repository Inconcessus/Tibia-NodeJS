const map = new Map([
  [293, 294],
  [461, 462]
]);

export default function onEnterTile(tile, creature) {

  if(!map.has(tile.id)) {
    return;
  }

  // Replace
  gameServer.world.creatureHandler.teleportCreature(creature, tile.getPosition().down());
  tile.replace(map.get(tile.id));

  return true;

}
