import { OTBBitFlag } from "../core/bitflag.js";
import { EventEmitter } from "../core/event-emitter.js"

const ThingPrototype = function(data) {

  /*
   * Class ThingPrototype
   * Container for a thing prototype that contains the data definition of every thing in the world
   */

  // Inherit from event emitter to handle events
  EventEmitter.call(this);

  // Set the properties passed from the OTB file
  this.id = data.id;
  this.flags = new OTBBitFlag(data.flags);
  this.properties = new Map(Object.entries(data.properties));

}

ThingPrototype.prototype = Object.create(EventEmitter.prototype);
ThingPrototype.prototype.constructor = ThingPrototype;

ThingPrototype.prototype.allowsDistanceUseWith = function() {

  /*
   * ThingPrototype.allowsDistanceUseWith
   * Returns whether use-with actions may target something that is not adjacent
   */

  if(!this.has("distanceUseWith")) {
    return false;
  }

  return this.getProperty("distanceUseWith");

}

ThingPrototype.prototype.hasFlag = function(flag) {

  /*
   * ThingPrototype.hasFlag
   * Returns true if a flag is set on the prototype
   */

  return this.flags.get(flag);

}

ThingPrototype.prototype.isHorizontal = function() {

  /*
   * ThingPrototype.isHorizontal
   * Returns true if the thing is a horizontal wall that supports hangables
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_HORIZONTAL);

}

ThingPrototype.prototype.isVertical = function() {

  /*
   * ThingPrototype.isVertical
   * Returns true if the thing is a vertical wall that supports hangables
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_VERTICAL);

}

ThingPrototype.prototype.getType = function() {

  /*
   * ThingPrototype.getType
   * Returns the type of the thing (e.g., container)
   */

  return this.getProperty("type");

}

ThingPrototype.prototype.getProperty = function(property) {

  /*
   * ThingPrototype.getProperty
   * Returns a property from the thing prototype or null if it does not exist
   */

  if(!this.has(property)) {
    return null;
  }

  return this.properties.get(property);

}

ThingPrototype.prototype.has = function(type) {

  /*
   * ThingPrototype.has
   * Returns true if the thing prototype has a particular property
   */

  return this.properties.has(type);

}

export { ThingPrototype };
