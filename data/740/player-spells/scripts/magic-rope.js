import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, parameter) {

  let tile = gameServer.world.getTileFromWorldPosition(source.getPosition());

  if(tile === null) {
    return false;
  }

  // Rope spots
  if(tile.id !== 384 && tile.id !== 418) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  // Go up
  gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.creatureHandler.teleportCreature(source, source.getPosition().ladder());

  return true;

}
