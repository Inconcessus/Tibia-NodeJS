import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { CONTAINERS } from "#data/items/identifiers.js";
import { Container } from "./container.js";

const DepotContainer = function(items) {

  /*
   * Class DepotContainer
   * Container for the player depot that can contain items. Each player has an individual depot stored at player.depot
   */

  // Inherits from container with a specific id and size
  Container.call(this, CONTAINERS.DEPOT, 30);

  // Add existing items to the depot
  for(let item of items) {
    this.internalPushThing(gameServer.database.fromJSON(item));
  }

}

DepotContainer.prototype = Object.create(Container.prototype);
DepotContainer.prototype.constructor = DepotContainer;

DepotContainer.prototype.getContainerId = function() {

  /*
   * DepotContainer.getContainerId
   * Returns hardcoded container id for depots
   */

  return CONST.CONTAINER.DEPOT;

}

DepotContainer.prototype.getAddRefusal = function(thing, index) {

  /*
   * DepotContainer.getAddRefusal
   * A depot holds a limited number of items counted over all of its nested containers
   */

  let numberOfItemsAdded = 1;

  if(thing instanceof Container) {
    numberOfItemsAdded = numberOfItemsAdded + thing.getNumberOfItemsTotal();
  }

  // Exceeds the max
  if(this.getNumberOfItemsTotal() + numberOfItemsAdded > CONFIG.WORLD.MAXIMUM_DEPOT_ITEMS) {
    return `Your depot may only contain ${CONFIG.WORLD.MAXIMUM_DEPOT_ITEMS} items.`;
  }

  return Container.prototype.getAddRefusal.call(this, thing, index);

}

DepotContainer.prototype.toJSON = function() {

  /*
   * DepotContainer.toJSON
   * Serializes the items of the depot to an array
   */

  return this.getItems();

}

export { DepotContainer };
