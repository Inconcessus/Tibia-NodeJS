export default function useDough(player, item, toWhere, toIndex) {

  /*
   * Function useDough
   * Script called when dough is used on an oven or a coal basin
   */

  let thing = toWhere.peekIndex(toIndex);

  if(thing === null) {
    return;
  }

  // Identifiers of the ovens and the coal basin
  if(![1786, 1788, 1790, 1792, 2601].includes(thing.id)) {
    return;
  }

  // Attempt to add bread: consume the dough
  if(player.addThing(gameServer.database.createThing(2689))) {
    item.consume(1);
  }

  return true;

}
