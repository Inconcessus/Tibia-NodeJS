import { Tile } from "#world/tile.js";
import { Container } from "#items/container.js";
import { FluidContainer } from "#items/fluid-container.js";

export default function useLamp(player, item, toWhere, toIndex) {

  /*
   * Function useLamp
   * Refills a used lamp from an oil-filled flask, burning away the oil and readying the lamp
   */

  // The flask must rest inside the targeted tile or container; a flask used on the lamp instead
  // is left to its own handling
  if(!(toWhere instanceof Tile) && !(toWhere instanceof Container)) {
    return;
  }

  let thing = toWhere.peekIndex(toIndex);

  // The target must be a flask still holding oil
  if(!(thing instanceof FluidContainer) || !thing.isOil()) {
    return;
  }

  // Ready the lamp and burn away the oil
  item.replace(gameServer.database.createThing(2044));
  thing.empty();

  return true;

}
