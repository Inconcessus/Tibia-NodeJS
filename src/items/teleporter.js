import { Item } from "./item.js";

const Teleporter = function(id) {

  /*
   * Class Teleporter
   * Wrapper for an item that teleports the player to another location
   */

  Item.call(this, id);

  // Teleporters may have a destination
  this.destination = null;

}

Teleporter.prototype = Object.create(Item.prototype);
Teleporter.prototype.constructor = Teleporter;

Teleporter.prototype.setDestination = function(destination) {

  /*
   * Teleporter.setDestination
   * Wrapper for an item that teleports players and items to another location
   */

  // Must be a position
  this.destination = destination;

}

Teleporter.prototype.getDestination = function() {

  /*
   * Teleporter.getDestination
   * Returns the destination of the teleporter
   */

  return this.destination;

}

export { Teleporter };
