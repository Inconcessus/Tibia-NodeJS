import CONST from "#const/constants.json" with { "type": "json" };

import { Tile } from "#world/tile.js";
import { Container } from "#items/container.js";

export default function useHelmetOfTheAncients(player, item, toWhere, toIndex) {

  /*
   * Function useHelmetOfTheAncients
   * Slots a small ruby into a burned-out helmet of the ancients, whichever way round the two are
   * used: one ruby is burned into the gem and the helmet lights up
   */

  // The ruby rests inside the targeted tile or container when the helmet is the used item; when
  // the ruby is used on the helmet the engine hands it to us directly
  let ruby = toWhere;

  if(toWhere instanceof Tile || toWhere instanceof Container) {
    ruby = toWhere.peekIndex(toIndex);
  }

  if(ruby === null) {
    return;
  }

  // Only a small ruby fuels the gem
  if(ruby.id !== 2147) {
    return;
  }

  // The effect follows the helmet, which loses its position once replaced
  let position = item.getPosition();

  // Burn one ruby into the gem and light the helmet
  ruby.consume(1);
  item.replace(gameServer.database.createThing(2343));

  if(position === null) {
    return true;
  }

  gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_RED);

  return true;

}
