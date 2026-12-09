export default function useWheat(player, item, toWhere, toIndex) {

  /*
   * Function useWheat
   * Script called when a handful of wheat is milled into flour
   */

  let thing = toWhere.peekIndex(toIndex);

  if(thing === null) {
    return;
  }

  // Mill
  if(![1381, 1382, 1383, 1384].includes(thing.id)) {
    return;
  }

  // Attempt to add
  if(player.addThing(gameServer.database.createThing(2692))) {
    item.consume(1);
  }

  return true;

}
