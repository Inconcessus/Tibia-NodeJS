import CONST from "#const/constants.json" with { "type": "json" };

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: raises a temporary magic wall
   */

  const MAGIC_WALL = 1498;

  // Attempt to add the magic wall
  if(!gameServer.world.createThing(target.getPosition(), MAGIC_WALL)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendDistanceEffect(source.getPosition(), target.getPosition(), CONST.EFFECT.PROJECTILE.ENERGY);

  return true;

}
