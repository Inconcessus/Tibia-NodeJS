import CONST from "#const/constants.json" with { "type": "json" };

export default function openPresent(player, item) {

  /*
   * openPresent
   * Kevin's present is sealed: prising it open destroys it in a puff of smoke, so it reaches
   * Dermot unopened or not at all
   */

  let position = item.getPosition();

  item.consume(1);

  if(position === null) {
    return;
  }

  gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.POFF);

}
