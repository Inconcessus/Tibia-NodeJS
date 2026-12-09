import { FluidContainer } from "#items/fluid-container.js";

export default function useFlour(player, item, toWhere, toIndex) {

  /*
   * Function useFlour
   * Script called when flour is used on a container with water
   */
 
  let thing = toWhere.peekIndex(toIndex);

  if(thing === null) {
    return;
  }

  // The item must contain water
  if(!(thing instanceof FluidContainer)) {
    return;
  }

  if(!thing.isWater()) {
    return;
  }

  // Managed to add
  if(player.addThing(gameServer.database.createThing(2693))) {
    thing.empty();
    item.consume(1);
  }

  return true;

}
