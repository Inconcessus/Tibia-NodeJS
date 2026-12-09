import { Tile } from "#world/tile.js";
import { Container } from "#items/container.js";

export default function usePumpkinhead(player, item, toWhere, toIndex) {

  /*
   * Function usePumpkinhead
   * Lights a pumpkinhead by putting a candlestick inside it
   */

  // A pumpkinhead used on the target, not something else used on the pumpkinhead
  if(!(toWhere instanceof Tile) && !(toWhere instanceof Container)) {
    return;
  }

  let thing = toWhere.peekIndex(toIndex);

  if(thing === null || thing.id !== 2047) {
    return;
  }

  item.transform(2097);
  thing.remove();

  return true;

}
