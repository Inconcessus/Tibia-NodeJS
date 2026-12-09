import CONST from "#const/constants.json" with { "type": "json" };

import { CreatureLight } from "../creatures/creature-light.js";
import { OTBBitFlag } from "../core/bitflag.js";
import { Condition } from "../combat/condition.js";
import { EventEmitter } from "../core/event-emitter.js"

const Thing = function(id) {

  /*
   * Class Thing
   * Base container for things (items, containers, corpses)
   */

  // Inherit from event emitter to handle events
  EventEmitter.call(this);

  // All things have an identifier
  this.id = id;

}

Thing.prototype = Object.create(EventEmitter.prototype);
Thing.prototype.constructor = Thing;

Thing.prototype.getId = function() {

  /*
   * Thing.getId
   * Returns the server identifier of the thing
   */

  return this.id;

}

Thing.prototype.getClientId = function() {

  /*
   * Thing.getClientId
   * Returns the client identifier of the thing
   */

  return gameServer.database.getClientId(this.id);

}

Thing.prototype.emit = function(which, ...args) {

  /*
   * Thing.emit
   * Emits an event to the shared prototype and then to the listeners on the thing itself
   */

  let prototype = this.getPrototype();

  if(prototype !== null) {
    prototype.emit(which, ...args);
  }

  EventEmitter.prototype.emit.call(this, which, ...args);

}

Thing.prototype.hasLight = function() {

  /*
   * Thing.hasLight
   * Returns true if the thing emits light
   */

  return this.hasAttribute("level") && this.hasAttribute("color");

}

Thing.prototype.getCondition = function() {

  /*
   * Thing.getCondition
   * Returns true if the item has a condition
   */

  switch(this.getAttribute("field")) {
    case "fire": return new Condition(CONST.CONDITION.BURN, 10, 10000);
    // Clears within a frame so each searing tile stepped on lands its own burst
    case "sear": return new Condition(CONST.CONDITION.SEAR, 1, 50);
    case "poison": return new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": 100 });
    case "energy": return new Condition(CONST.CONDITION.ENERGY, 5, 10000);
    case "blood": return new Condition(CONST.CONDITION.BLEED, 10, 1000);
    default: return null;
  }

}

Thing.prototype.getLight = function() {

  /*
   * Thing.getLight
   * Returns the light level and color the thing emits or null when it emits none
   */

  if(!this.hasAttribute("level") || !this.hasAttribute("color")) {
    return null;
  }

  let level = Number(this.getAttribute("level"));
  let color = Number(this.getAttribute("color"));

  return new CreatureLight({ level, color } );

}

Thing.prototype.getLookText = function() {

  /*
   * Thing.getLookText
   * Default function when looking at a thing
   */

  let name = this.getName();
  let article = this.getArticle();

  if(article === null) {
    return `You see ${name}.`;
  } else {
    return `You see ${article} ${name}.`;
  }

}

Thing.prototype.handleUseWith = Function.prototype;
Thing.prototype.handleUse = Function.prototype;

Thing.prototype.allowsDistanceUseWith = function() {

  /*
   * Thing.allowsDistanceUseWith
   * Returns whether the item may be used with something that is not adjacent
   */

  let prototype = this.getPrototype();

  if(prototype === null) {
    return false;
  }

  return prototype.allowsDistanceUseWith();

}

Thing.prototype.hasUniqueId = function() {

  /*
   * Thing.hasUniqueId
   * Returns true if the item has a unique identifier
   */

  return this.uid !== undefined;

}

Thing.prototype.hasUniqueAction = function(which) {

  /*
   * Thing.hasUniqueAction
   * Returns true when the unique of the thing answers the requested event itself
   */

  if(!this.hasUniqueId()) {
    return false;
  }

  let actions = gameServer.database.getUnique(this.getUniqueId());

  if(actions === null) {
    return false;
  }

  return actions.some(action => action.on === which);

}

Thing.prototype.scheduleDecay = function() {

  /*
   * Thing.scheduleDecay
   * Schedules the decay event for a particular thing
   */

  // Defensive
  if(!this.isDecaying()) {
    return;
  }

  // If there is no duration: set the default decay duration
  if(this.getDuration() === null) {
    this.setDuration(this.getDecayProperties().duration);
  }

  // Schedule a decay event at the requested duration
  this.scheduleDecayDuration(this.duration);

}

Thing.prototype.getUniqueId = function() {

  /*
   * Thing.getUniqueId
   * Returns the unique identifier of the thing or null when it does not have one
   */

  if(this.uid === undefined) {
    return null;
  }

  return this.uid;

}


Thing.prototype.getActionId = function() {

  /*
   * Thing.getActionId
   * Returns the configured actionId
   */

  if(!this.hasActionId()) {
    return null;
  }

  return this.actionId;

}

Thing.prototype.setActionId = function(actionId) {

  /*
   * Thing.setActionId
   * Sets the action id to a number
   */

  this.actionId = actionId;

}

Thing.prototype.setUniqueId = function(uid) {

  /*
   * Thing.setUniqueId
   * Sets the unique identifier of a thing and subscribes its configured action to the thing itself
   */

  // Cancel any scheduled events
  if(this.scheduledDecayEvent) {
    this.scheduledDecayEvent.cancel();
  }

  // Unsubscribe the actions of a previously assigned identifier
  let previous = gameServer.database.getUnique(this.getUniqueId());

  if(previous !== null) {
    for(let action of previous) {
      this.off(action.on, action.callback);
    }
  }

  // The identifier is being cleared
  if(uid === null) {
    return delete this.uid;
  }

  // Update the identifier
  this.uid = uid;

  // Uniques respond to their own events (e.g., use, move) through their instance listeners
  let actions = gameServer.database.getUnique(uid);

  if(actions !== null) {
    for(let action of actions) {
      this.on(action.on, action.callback);
    }
  }

}

Thing.prototype.setDuration = function(duration) {

  /*
   * Thing.setDuration
   * Sets the default decay duration for a thing in milliseconds
   */

  this.duration = duration;

}

Thing.prototype.setContent = function(content) {

  /*
   * Thing.setContent
   * Sets the content of a thing
   */

  this.content = content;

}

Thing.prototype.getArticle = function() {

  /*
   * Thing.getArticle
   * Returns the thing article from the items.xml
   */

  return this.getAttribute("article");

}

Thing.prototype.hasAttribute = function(attribute) {

  /*
   * Thing.hasAttribute
   * Returns true if the prototype has an attribute
   */

  let prototype = this.getPrototype();

  if(prototype === null) {
    return null;
  }

  return prototype.has(attribute);

}

Thing.prototype.getAttribute = function(attribute) {

  /*
   * Thing.getAttribute
   * Returns an attribute from the thing prototype
   */

  // Fetch properties
  let prototype = this.getPrototype();

  if(prototype === null) {
    return null;
  }

  return prototype.getProperty(attribute);

}

Thing.prototype.getPrototype = function() {

  /*
   * Thing.getPrototype
   * Returns the data object prototype based on the identifier
   */

  return gameServer.database.getThingPrototype(this.id);

}

Thing.prototype.getName = function() {

  /*
   * Thing.getName
   * Returns the thing name from the items.xml
   */

  // Only return the name
  return this.getAttribute("name");

}

Thing.prototype.getRemainingDuration = function() {

  /*
   * Thing.getRemainingDuration
   * Returns the remaining duration on a thing
   */

  // Not decaying: read the stored duration (null when unset, matching getDuration)
  if(!this.isDecaying()) {
    return this.getDuration();
  }

  // Return the remaining milliseconds until decay
  return this.scheduledDecayEvent.getRemainingDuration();

}

Thing.prototype.getDuration = function() {

  /*
   * Thing.getDuration
   * Returns the remaining duration of the thing or null when it does not expire
   */

  if(this.duration === undefined) {
    return null;
  }

  return this.duration;

}

Thing.prototype.getDescription = function() {

  /*
   * Thing.getDescription
   * Returns the thing description from the items.xml
   */

  return this.getAttribute("description");

}

Thing.prototype.getCount = function() {

  /*
   * Thing.getCount
   * Returns the count of an item (always 1 for non-stackables)
   */

  // Stackables have a count
  if(this.isStackable()) {
    return this.count;
  }

  return 1;

}

Thing.prototype.hasActionId = function() {

  /*
   * Thing.hasActionId
   * Returns true if the thing has an actionID
   */

  return this.hasOwnProperty("actionId");

}

Thing.prototype.remove = function() {

  /*
   * Thing.remove
   * Removes an item from the gameworld
   */

  // Removing is identical as replacing with null
  return this.replace(null);

}

Thing.prototype.transform = function(id) {

  /*
   * Thing.transform
   * Replaces this thing with its counterpart for another server identifier
   */

  let replacement = gameServer.database.swapThing(this, id);

  if(replacement === null) {
    return null;
  }

  return this.replace(replacement);

}

Thing.prototype.isDecaying = function() {

  /*
   * Thing.isDecaying
   * Returns true if the thing is a decaying thing
   */

  return this.hasAttribute("decayTo");

}

Thing.prototype.isBlockProjectile = function() {

  /*
   * Thing.isBlockProjectile
   * Returns true if the thing blocks projectiles
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_BLOCK_PROJECTILE);

}

Thing.prototype.isDistanceReadable = function() {

  /*
   * Thing.isDistanceReadable
   * Returns true if the item is readable from a distance
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_ALLOWDISTREAD);

}

Thing.prototype.isBlockPathfind = function() {

  /*
   * Thing.isBlockPathfind
   * Returns true if the thing blocks pathfinding
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_BLOCK_PATHFIND);

}

Thing.prototype.isBlockSolid = function() {

  /*
   * Thing.isBlockSolid
   * Returns true if the item blocks solid items
   */

  return this.hasFlag(OTBBitFlag.prototype.flags.FLAG_BLOCK_SOLID);

}

Thing.prototype.isFluidSource = function() {

  /*
   * Thing.isFluidSource
   * Returns true if the item is a fluid source
   */

  return this.hasAttribute("fluidSource");

}

Thing.prototype.hasFlag = function(flag) {

  /*
   * Thing.hasFlag
   * Returns whether the flag in the data object is set
   */

  return this.getPrototype().hasFlag(flag);

}

Thing.prototype.cleanup = function() {

  /*
   * Thing.cleanup
   * Cleans up references and deleted schedueld events
   */

  this.cancelScheduledEvents();

}

Thing.prototype.cancelScheduledEvents = function() {

  /* 
   * Thing.cancelScheduledEvents
   * Clears all scheduled events on a thing
   */

  if(this.scheduledDecayEvent) {
    this.scheduledDecayEvent.cancel();
  }

  delete this.scheduledDecayEvent;

}

Thing.prototype.scheduleDecayDuration = function(duration) {

  /*
   * Thing.scheduleDecayDuration
   * Schedules a decay event for a particular thing
   */

  // Cancel any decay already scheduled so a re-schedule never leaks the previous event
  // (e.g. loading a saved item, which schedules once on create and again with its duration)
  if(this.scheduledDecayEvent) {
    this.scheduledDecayEvent.cancel();
  }

  // Get the decaying properties
  let { decayTo } = this.getDecayProperties();

  // Decay to zero means remove from game world
  if(decayTo === 0) {

    this.scheduledDecayEvent = gameServer.world.eventQueue.addEventMilliseconds(
      this.remove.bind(this),
      duration
    );

  } else {

    // Schedule an event to create a replace the item with a new item: the new decay process is started when an item is created
    this.scheduledDecayEvent = gameServer.world.eventQueue.addEventMilliseconds(
      this.decayCallback.bind(this, decayTo),
      duration
    );

  }

}

Thing.prototype.getDecayProperties = function() {

  /*
   * Thing.getDecayProperties
   * Returns the decay properties of the thing
   */

  // Read from the prototype in miliseconds
  let decayTo = Number(this.getAttribute("decayTo"));
  let duration = 1E3 * Number(this.getAttribute("duration"));

  return { decayTo, duration } 

}

export { Thing };
