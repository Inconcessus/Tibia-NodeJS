import { Tile } from "#world/tile.js";
import { Container } from "#items/container.js";

export default function useKnife(player, item, toWhere, toIndex) {

  /*
   * Function useKnife
   * Carves a pumpkin into a pumpkinhead
   */

  // A knife used on the target, not something else used on the knife
  if(!(toWhere instanceof Tile) && !(toWhere instanceof Container)) {
    return;
  }

  let thing = toWhere.peekIndex(toIndex);

  if(thing === null || thing.id !== 2683) {
    return;
  }

  thing.transform(2096);

  return true;

}
