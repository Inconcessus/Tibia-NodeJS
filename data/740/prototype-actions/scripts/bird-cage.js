import CONST from "#const/constants.json" with { "type": "json" };

export default function useBirdCage(player, item) {

  /*
   * Function useBirdCage
   * The bird sings, and once in a thousand times the cage is found empty
   */

  if(Math.roll(0.001)) {
    item.transform(2094);
    return;
  }

  gameServer.world.sendMagicEffect(item.getParent().getPosition(), CONST.EFFECT.MAGIC.SOUND_YELLOW);

}
