import CONST from "#const/constants.json" with { "type": "json" };

export default function playPiano(player, item) {

  /*
   * Function playPiano
   * Plays the piano, which sounds green or purple at even odds
   */

  let effect = CONST.EFFECT.MAGIC.SOUND_PURPLE;

  if(Math.roll(0.5)) {
    effect = CONST.EFFECT.MAGIC.SOUND_GREEN;
  }

  gameServer.world.sendMagicEffect(item.getParent().getPosition(), effect);

}
