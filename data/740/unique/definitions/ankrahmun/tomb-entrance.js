import CONST from "#const/constants.json" with { "type": "json" };

const SHOVEL_ID = 2554;
const HOLE_ID = 489;
const DIG_CHANCE = 0.2;

export default function useWithShovel(player, sand, source) {

  /*
   * useWithShovel
   * A shovel digs through the sand over a tomb one time in five, opening a hole that closes again
   */

  if(source.getId() !== SHOVEL_ID) {
    return false;
  }

  gameServer.world.sendMagicEffect(sand.getPosition(), CONST.EFFECT.MAGIC.POFF);

  if(!DIG_CHANCE.roll()) {
    return false;
  }

  sand.replace(HOLE_ID);

  return true;

}
