import CONST from "#const/constants.json" with { "type": "json" };
import { CONTAINERS } from "#data/items/identifiers.js";
import { Container } from "./container.js";
import { Key } from "./key.js";

const Keyring = function(items) {

  /*
   * Class Keyring
   * Container for the player depot that can contain items. Each player has an individual depot stored at player.depot
   */

  // Inherits from container with a specific id and size
  Container.call(this, CONTAINERS.KEYRING, 30);

  // Add existing items to the depot
  for(let item of items) {
    this.internalPushThing(gameServer.database.fromJSON(item));
  }

}

Keyring.prototype = Object.create(Container.prototype);
Keyring.prototype.constructor = Keyring;

Keyring.prototype.getContainerId = function() {

  /*
   * Keyring.getContainerId
   * Returns the hardcoded keyring identifier
   */

  return CONST.CONTAINER.KEYRING;

}

Keyring.prototype.getWeight = function() {

  /*
   * Keyring.getWeight
   * Returns the weight of the keyring (it has no self weight)
   */

  let total = 0;

  // Recursive
  for(let item of this.getItems()) {
    total = total + item.getWeight();
  }

  return total;

}

Keyring.prototype.hasKey = function(actionId) {

  /*
   * Keyring.hasKey
   * Returns true if a key with action identifier exists
   */

  for(let item of this.getItems()) {
    if(item.getActionId() === actionId) {
      return true;
    }
  }

  return false;

}

Keyring.prototype.getAddRefusal = function(thing, index) {

  /*
   * Keyring.getAddRefusal
   * A keyring carries nothing but keys
   */

  if(!(thing instanceof Key)) {
    return "You can only put keys on the keyring.";
  }

  return Container.prototype.getAddRefusal.call(this, thing, index);

}

Keyring.prototype.toJSON = function() {

  /*
   * Keyring.toJSON
   * Serializes the items of the depot to an array
   */

  return this.getItems();

}

export { Keyring };
