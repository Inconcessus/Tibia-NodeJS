import CONST from "#const/constants.json" with { "type": "json" };
import { Geometry } from "#core/geometry.js";

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: grows a blocking plant on the tile
   * in front of the caster
   */

  const RUSH_WOOD = 1499;

  let position = Geometry.rotate2D(source.getPosition(), source.getDirection(), 1, 0);

  // The tile in front must be free: otherwise the cast fails and costs nothing
  if(!gameServer.world.createThing(position, RUSH_WOOD)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}
