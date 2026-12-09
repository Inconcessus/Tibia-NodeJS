import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: removes the top movable
   * item from the target tile
   */

  let tile = gameServer.world.getTileFromWorldPosition(target.getPosition());

  if(tile === null) {
    return false;
  }

  let thing = tile.getTopItem();

  // Nothing that can be disintegrated on the tile
  if(thing === null || !thing.isMoveable()) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.POFF);

  thing.remove();

  return true;

}
