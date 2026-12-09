import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, parameter) {

  // What are we facing
  let facePosition = source.getPosition().getPositionFromDirection(source.getDirection());
  let faceTile = gameServer.world.getTileFromWorldPosition(facePosition);

  // If there is no tile there
  if(faceTile === null) {

    // See what is down of it
    let downTile = gameServer.world.getTileFromWorldPosition(facePosition.down());
    
    // Tile does not exist or is occuppied
    if(downTile === null || downTile.isOccupied()) {
      return false;
    }

    gameServer.world.sendMagicEffect(downTile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
    gameServer.world.creatureHandler.teleportCreature(source, downTile.getPosition());
    return true;

  }

  // Above the player must be empty
  let directUpTile = gameServer.world.getTileFromWorldPosition(source.getPosition().up());
  if(directUpTile === null) {

    let upTile = gameServer.world.getTileFromWorldPosition(facePosition.up());
    
    if(upTile === null || upTile.isOccupied()) {
      return false;
    }

    gameServer.world.sendMagicEffect(upTile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
    gameServer.world.creatureHandler.teleportCreature(source, upTile.getPosition());
    return true;

  }

  return false;

}
