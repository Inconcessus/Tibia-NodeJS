import { Item } from "./item.js";

const Depot = function(id) {

  /*
   * Class Depot
   * Item for the player depot that can contain items. Each player has an individual depot stored at player.depot
   */

  Item.call(this, id);

}

Depot.prototype = Object.create(Item.prototype);
Depot.prototype.constructor = Depot;

Depot.prototype.handleUse = function(player) {

  /*
   * Depot.handleUse
   * Called when a depot box is used
   */

  // Open the depot container
  return player.containerManager.toggleDepot(this);

}

export { Depot };
