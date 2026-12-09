export default function blueberryBush(player, item, tile, index) {

  /*
   * Function blueberryBush
   * Picks blueberries from a blueberry bush
   */

  item.replace(gameServer.database.createThing(2786));

  let amount = Number.prototype.randomExp(3, 10, 3);
  player.addThing(gameServer.database.createThing(2677).setCount(amount));

}
