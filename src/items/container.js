import CONFIG from "#config" with { "type": "json" };

import { Item } from "./item.js";
import { Readable } from "./readable.js";
import { ContainerPacket, ContainerWeightPacket } from "../network/protocol.js";

const Container = function(id, size) {

  /*
   * Class Container
   * Class that describes a container where inputs can be placed in
   */

  // Inherits from item
  Item.call(this, id);

  // Assign a global unique identifier to each container that is persistent
  this.cid = this.generateUID();
  this.size = size;
  this.items = new Array();

  // Players watching the container
  this.spectators = new Set();

}

Container.prototype = Object.create(Item.prototype);
Container.prototype.constructor = Container;

Container.uid = 0xFF;

Container.prototype.getLookText = function(adjacent, inLineOfSight) {

  /*
   * Container.getLookText
   * Returns the look text of an item
   */

  // Create the string
  let text = new Array();

  // Volume is only shown for ordinary containers held or seen up close; the period stays on the sentence
  if(adjacent && !this.hasUniqueId()) {
    text.push(`${this.getSubjectString()} (vol: ${this.getSize()}).`);
  } else {
    text.push(`${this.getSubjectString()}.`);
  }

  // Add weight when adjacent and pickupable
  if(adjacent && this.showsWeight()) {
    text.push(`It weighs ${this.getWeightString()}.`);
  }

  return "You see " + text.join(" ");

}

Container.prototype.generateUID = function() {

  /*
   * Container.generateUID
   * Generates a unique sequential container identifier
   */

  return Container.uid++;

}

Container.prototype.getContainerId = function() {

  /*
   * Container.getContainerId
   * Returns the container identifier
   */

  return this.cid;

}

Container.prototype.isNested = function() {

  /*
   * Container.isNested
   * Returns true if the container is nested
   */

  return this.getParent() instanceof Container;

}

Container.prototype.handleUse = function(player) {

  /*
   * Container.handleUse
   * Fired when a container is used
   */

  return player.containerManager.toggleContainer(this);

}

Container.prototype.takeItem = function(id, count) {

  /*
   * Container.takeItem
   * Takes a number of items from the container and all nested containers: all or nothing
   */

  // Count first so that taking is all-or-nothing
  if(this.countItem(id) < count) {
    return null;
  }

  let things = new Array();

  this.internalTakeItem(id, count, things);

  return things;

}

Container.prototype.countItem = function(id) {

  /*
   * Container.countItem
   * Counts the number of items with the identifier in the container and all nested containers
   */

  let total = 0;

  for(let item of this.getItems()) {

    // A matching container counts as a single unit and is never entered: it is taken whole
    if(item instanceof Container) {
      total = total + item.countItem(id);
    }

    if(item.getId() === id) {
      total = total + item.getCount();
    }

  }

  return total;

}

Container.prototype.countFluidContainers = function(id, fluidType) {

  /*
   * Container.countFluidContainers
   * Counts fluid containers of an identifier holding a specific fluid type, nested containers included
   */

  let total = 0;

  for(let item of this.getItems()) {

    if(item instanceof Container) {
      total = total + item.countFluidContainers(id, fluidType);
    }

    if(item.getId() === id && item.getFluidType() === fluidType) {
      total = total + 1;
    }

  }

  return total;

}

Container.prototype.takeFluidContainers = function(id, fluidType, count) {

  /*
   * Container.takeFluidContainers
   * Takes fluid containers of an identifier holding a specific fluid type from this and all nested containers: all or nothing
   */

  // Count first so that taking is all-or-nothing
  if(this.countFluidContainers(id, fluidType) < count) {
    return null;
  }

  let things = new Array();

  this.internalTakeFluidContainers(id, fluidType, count, things);

  return things;

}

Container.prototype.internalTakeFluidContainers = function(id, fluidType, remaining, things) {

  /*
   * Container.internalTakeFluidContainers
   * Removes matching fluid containers into { things } and returns the count that still remains to be taken elsewhere
   */

  for(let item of this.items.slice()) {

    if(remaining === 0) {
      return 0;
    }

    // Recursive first
    if(item instanceof Container) {
      remaining = item.internalTakeFluidContainers(id, fluidType, remaining, things);
    }

    if(remaining === 0) {
      return 0;
    }

    // A fluid container is never stackable: it is taken whole
    if(item.getId() === id && item.getFluidType() === fluidType) {
      things.push(this.removeThing(item, 1));
      remaining = remaining - 1;
    }

  }

  return remaining;

}

Container.prototype.internalTakeItem = function(id, remaining, things) {

  /*
   * Container.internalTakeItem
   * Removes items with the identifier into { things } and returns the count that still remains to be taken elsewhere
   */

  for(let item of this.items.slice()) {

    if(remaining === 0) {
      return 0;
    }

    // Recursive first
    if(item instanceof Container) {
      remaining = item.internalTakeItem(id, remaining, things);
    }

    if(remaining === 0) {
      return 0;
    }

    // Match
    if(item.getId() === id) {
      let itemCount = Math.min(remaining, item.getCount());
      things.push(this.removeThing(item, itemCount));
      remaining = remaining - itemCount;
    }

  }

  return remaining;

}

Container.prototype.getItems = function() {

  /*
   * Container.getItems
   * Returns the items in the container
   */

  return this.items;

}

Container.prototype.getSize = function() {

  /*
   * Container.getSize
   * Returns the size of the container
   */

  return this.size;

}

Container.prototype.getNumberItems = function() {

  /*
   * Container.getNumberItems
   * Returns the number of items in the container
   */

  return this.getItems().length;

}

Container.prototype.getNumberOfItemsTotal = function() {

  /*
   * Container.getNumberOfItemsTotal
   * Returns the total number of items in the container and all nested containers
   */

  let total = this.getNumberItems();

  for(let item of this.getItems()) {
    if(item instanceof Container) {
      total = total + item.getNumberOfItemsTotal();
    }
  }

  return total;

}

Container.prototype.getWeight = function() {

  /*
   * Container.getWeight
   * Returns the total weight of the container including children
   */

  // Own weight: a container without a weight attribute weighs nothing by itself
  let total = 0;
  let weight = this.getAttribute("weight");

  if(weight !== null) {
    total = weight;
  }

  // Recursively add children
  for(let item of this.getItems()) {
    total = total + item.getWeight();
  }

  return total;

}

Container.prototype.refresh = function() {

  /*
   * Container.refresh
   * Informs spectators of the container
   */

  this.informSpectators();

}

Container.prototype.addSpectator = function(player) {
  
  /*
   * Container.addSpectator
   * Adds a player spectator to the container
   */
  
  this.spectators.add(player);

} 

Container.prototype.removeSpectator = function(player) {

  /*
   * Container.removeSpectator
   * Removes a player spectator from the container
   */

  this.spectators.delete(player);

}

Container.prototype.isEmpty = function() {

  /*
   * Container.isEmpty
   * Returns true if the container is empty
   */

  return this.getNumberItems() === 0;

}

Container.prototype.isFull = function() {

  /*
   * Container.isFull
   * Returns true if the container is full and no empty slots exist within it
   */

  return this.getNumberItems() >= this.size;

}

Container.prototype.copyContents = function(container) {

  /*
   * Container.copyContents
   * Copies over the contents from one containers to another
   */

  // Set the items and update the parent to the new container
  this.items = container.getItems();

  for(let item of this.getItems()) {
    item.setParent(this);
  }

  // Drop all references in the old container
  container.items = new Array();

}

Container.prototype.peekIndex = function(index) {

  /*
   * Container.peekIndex
   * Returns an item from the container
   */

  // Invalid index requested
  if(!this.isValidIndex(index)) {
    return null;
  }

  // More than the number of items in the array; there is nothing
  if(index >= this.getNumberItems()) {
    return null;
  }

  return this.items[index];

}

Container.prototype.informSpectators = function() {

  /*
   * Container.informSpectators
   * Broadcasts a packet to all observers of the container
   */

  let packet = new ContainerPacket(this);

  // All spectators
  for(let spectator of this.spectators) {
    spectator.write(packet);
  }

  // Bubble the weight change up to every holder above this container
  this.informSpectatorsWeight();

}

Container.prototype.informSpectatorsWeight = function() {

  /*
   * Container.informSpectatorsWeight
   * Bubbles the weight change up the holder chain so every holder refreshes the weight-derived state it exposes
   */

  let parent = this.getParent();

  while(parent !== null) {

    parent.writeWeight();

    // The tile or player at the top of the chain has no further holder to notify
    if(parent.isTopParent()) {
      return;
    }

    parent = parent.getParent();

  }

}

Container.prototype.pushThing = function(thing) {

  /*
   * Container.pushThing
   * Pushes a thing to the container without any checks
   */

  this.internalPushThing(thing);

}

Container.prototype.writeWeight = function() {

  /*
   * Container.writeWeight
   * Sends a lightweight weight update for this container to each of its spectators
   */

  let packet = new ContainerWeightPacket(this);

  for(let spectator of this.getSpectators()) {
    spectator.write(packet);
  }

}

Container.prototype.removeThing = function(thing, count) {

  /*
   * Container.removeThing
   * Removes reference of { thing } with { count } and returns the removed portion
   */

  // Get the index then remove from index
  let index = this.items.indexOf(thing);

  if(index === -1) {
    return null;
  }

  let removed = this.removeIndex(index, count);
  this.refresh();

  return removed;

}

Container.prototype.replaceThing = function(currentThing, newThing) {

  /*
   * Container.replaceThing
   * Replaces the thing with another thing (may be null)
   */

  // Attempt to find a reference to the current item
  let index = this.items.indexOf(currentThing);

  if(index === -1) {
    return null;
  }

  // Replace the item
  this.internalReplace(index, newThing).cleanup();

  // Write changes
  this.informSpectators();

  return newThing;

}

Container.prototype.removeIndex = function(index, count) {

  /*
   * Container.removeIndex
   * Removes an item count from the requested index
   */

  // Not a valid index
  if(!this.isValidIndex(index)) {
    return null;
  }

  // We take a peek at the item at the passed index position
  let thing = this.peekIndex(index);

  if(thing === null) {
    return null;
  }

  // The thing is not stackable: remove the currently peeked at thing but return a reference to the item
  if(!thing.isStackable()) {
    return this.internalRemoveIndex(index);
  }

  // Different handling for stackable items
  return this.removeStackable(index, thing, count);

}

Container.prototype.canAddThing = function(thing, index) {

  /*
   * Container.canAddThing
   * Returns true if the thing can be added at the index
   */

  return this.getMaximumAddCount(thing, index) >= thing.getCount();


}

Container.prototype.addThing = function(thing, index = 0) {

  /*
   * Container.addThing
   * Function to add an item to the container
   */

  if(thing === null) {
    return false;
  }

  // Guard against impossible situations
  if(!this.canAddThing(thing, index)) {
    return false;
  }

  // Peek at the requested index
  let currentThing = this.peekIndex(index);

  if(currentThing !== null) {

    // If adding to another container: we may push it and need to inform
    if(currentThing instanceof Container) {

      if(currentThing.isFull()) {
        return false;
      }

      currentThing.add(thing);
      currentThing.informSpectators();
      return true;

    }

    if(currentThing.isStackableWith(thing)) {
      return this.addStackable(currentThing, thing);
    }

  }

  // Guard against invalid indices
  if(this.isFull()) {
    return false;
  }

  // Container becomes the parent of the thing
  return this.add(thing);

}

Container.prototype.closeSpectator = function(spectator) {

  /*  
   * Container.closeSpectator
   * Closes the container for a specific { spectator }
   */

  spectator.containerManager.closeContainer(this);

  // Recurse
  for(let item of this.getItems()) {
    if(item instanceof Container || item instanceof Readable) {
      item.closeSpectator(spectator);
    }
  }

}

Container.prototype.closeSpectators = function() {

  /*
   * Container.closeSpectators
   * Force closes the container for all of its spectators and recurses into nested containers
   */

  // Close this container for each of its spectators
  for(let spectator of this.getSpectators()) {
    spectator.containerManager.closeContainer(this);
  }

  // A nested container may be watched by a player that does not watch this parent: recurse so it is closed too
  for(let item of this.getItems()) {
    if(item instanceof Container || item instanceof Readable) {
      item.closeSpectators();
    }
  }

}

Container.prototype.checkSpectators = function() {

  /*
   * Container.checkSpectators
   * Checks whether the spectators of the container can still see it and recurses into nested containers
   */

  // Close this container for every spectator that can no longer reach it
  for(let spectator of this.getSpectators()) {
    if(!spectator.isBesidesThing(this)) {
      spectator.containerManager.closeContainer(this);
    }
  }

  // A nested container may be watched by a player that does not watch this parent: recurse so it is checked too
  for(let item of this.getItems()) {
    if(item instanceof Container || item instanceof Readable) {
      item.checkSpectators();
    }
  }

}

Container.prototype.acceptsChildren = function(thing) {

  /*
   * Container.acceptsChildren
   * Runs up the parent chain to check whether all parents accept children (e.g., not mailboxes)
   */

  let parent = this.getParent();

  // A detached container cannot accept children
  if(parent === null) {
    return "You cannot add this item here.";
  }

  // Done
  if(parent.isTopParent()) {
    return null;
  }

  // Parent does not accept: traceback
  return parent.acceptsChildren(thing);

}

Container.prototype.getAddRefusal = function(thing, index) {

  /*
   * Container.getAddRefusal
   * Returns why the thing may not be added at the index at all, or null when it may
   */

  // This is not a valid index
  if(!this.isValidIndex(index)) {
    return "You cannot add this item here.";
  }

  // Guard against items that cannot be picked up
  if(!thing.isPickupable()) {
    return "You cannot take this item.";
  }

  // Whether a parent container does not accept this child
  let childPermission = this.acceptsChildren(thing);

  if(childPermission !== null) {
    return childPermission;
  }

  // A container that includes itself is not possible
  if(this.contains(thing)) {
    return "You cannot put this container inside itself.";
  }

  let currentThing = this.peekIndex(index);

  // Definitely space in the container
  if(currentThing === null) {
    return null;
  }

  // Stackable and the same identifier: what does not fit overflows into a free slot
  if(currentThing.isStackableWith(thing)) {
    return null;
  }

  // Dragging over another container: the other one decides whether it takes the thing
  if(currentThing instanceof Container) {

    if(currentThing.isFull()) {
      return "This container is full.";
    }

    return currentThing.getAddRefusal(thing, currentThing.getNumberItems());

  }

  // It is full and we do not include ourself
  if(this.isFull()) {
    return "This container is full.";
  }

  return null;

}

Container.prototype.getMaximumAddCount = function(thing, index) {

  /*
   * Container.getMaximumAddCount
   * Implements the API that returns the maximum addable count of a thing at a particular slot: 0 means none
   */

  // A refused add takes nothing at all: this is the only way the count becomes zero
  if(this.getAddRefusal(thing, index) !== null) {
    return 0;
  }

  let currentThing = this.peekIndex(index);

  // Topping up a stack in a full container: only what the stack itself still has room for
  if(currentThing !== null && currentThing.isStackableWith(thing) && this.isFull()) {
    return currentThing.getRemainingCountAvailable();
  }

  return CONFIG.WORLD.MAXIMUM_STACK_COUNT;

}

Container.prototype.getSpectators = function() {

  /*
   * Container.getSpectators
   * Returns the spectators of the container
   */

  return this.spectators;

}

Container.prototype.cleanup = function() {

  /*
   * Container.cleanup
   * Called when a container is e.g., destroyed in water
   */

  // Generic thing cleanup
  Item.prototype.cleanup.call(this);

  // Clean up all the spectators
  for(let spectator of this.getSpectators()) {
    spectator.containerManager.closeContainer(this);
  }

  // Recursive cleanup for all items inside the container
  for(let item of this.getItems()) {
    item.cleanup();
  }

}

Container.prototype.internalPushThing = function(thing) {

  /*
   * Container.internalPushThing
   * Pushes an item to the container
   */

  if(this.isFull()) {
    return false;
  } 
  
  this.items.push(thing);

  thing.setParent(this);

  return true;

}

Container.prototype.add = function(thing) {

  /*
   * Container.add
   * Adds a thing to the container and sends a refresh
   */

  if(!this.internalPushThing(thing)) {
    return false;
  }

  this.refresh();

  return true;

}

Container.prototype.contains = function(container) {

  /*
   * Container.contains
   * Returns true when a container is contained within itself
   */

  let current = this;

  // Confirm we are not placing a container in to itself
  while(true) {

    if(current.isTopParent()) {
      return false;
    }

    // We found a parent being itself
    if(current === container) {
      return true;
    }

    // Proceed to the next parent
    current = current.getParent();

  }

  return false;

}

Container.prototype.addStackable = function(currentThing, thing) {

  /*
   * Container.addStackable
   * Private function to add a stackable item to the container
   */

  // If we add both counts
  let expected = currentThing.getCount() + thing.getCount();

  // Fits within the maximum stack count: update the count of the current item
  if(expected <= CONFIG.WORLD.MAXIMUM_STACK_COUNT) {
    currentThing.setCount(expected);
    this.refresh();
    return true;
  }

  // The overflow needs a free slot: refuse before mutating so no items are destroyed
  if(this.isFull()) {
    return false;
  }

  // Stack whatever is there to the maximum and calculate the overflow
  currentThing.setCount(CONFIG.WORLD.MAXIMUM_STACK_COUNT);

  let overflow = expected - CONFIG.WORLD.MAXIMUM_STACK_COUNT;

  // Create a new thing with the overflow amount
  return this.add(gameServer.database.createThing(thing.getId()).setCount(overflow));

}

Container.prototype.removeStackable = function(index, currentThing, count) {
  
  /*
   * Container.removeStackable
   * Removes an item by an identifier and ammount
   */
  
  // Total or more requested than available
  if(count >= currentThing.getCount()) {
    return this.internalRemoveIndex(index);
  }

  // Reduce the existing stack
  currentThing.setCount(currentThing.getCount() - count);

  // Create the overflow stack
  return gameServer.database.createThing(currentThing.getId()).setCount(count);

}

Container.prototype.isValidIndex = function(index) {

  /*
   * Container.isValidIndex
   * Returns true only if the index is within the container bounds
   */

  // Within bounds
  return Number.isSafeInteger(index) && (index >= 0) && (index < this.size);

}

Container.prototype.replace = function(thing) {

  /*
   * Container.replace
   * Overrides the replace callback called on a Thing
   */

  // Replacing a container within another container means copying over items
  if(thing instanceof Container) {
    thing.copyContents(this);
  }

  if(this.getParent() === null) {
    return null;
  }

  // Delegate to the parent
  this.getParent().replaceThing(this, thing);
  this.cleanup();

  return thing;

}

Container.prototype.internalReplace = function(index, newThing) {

  /*
   * Container.internalReplace
   * Internal function replace an item with another in the container
   */

  // Nothing new, remove
  if(newThing === null) {
    return this.internalRemoveIndex(index);
  }

  // Update the parent of the new item
  newThing.setParent(this);
  
  // Replace it
  return this.items.splice(index, 1, newThing).pop();

}

Container.prototype.internalRemoveIndex = function(index) {

  /*
   * Container.internalRemoveIndex
   * Internal function force remove an item from the container
   */

  let thing = this.items.splice(index, 1).pop();

  thing.setParent(null);

  // Delete the thing from the stack
  return thing;

}

Container.prototype.removeAllItems = function() {

  /*
   * Container.removeAllItems
   * Removes all items from the container and drops references
   */

  let items = this.items.splice(0);

  for(let item of items) {
    item.setParent(null);
  }

  return items;

}

Container.prototype.toJSON = function() {

  /*
   * Container.toJSON
   * Serializes the container to JSON format 
   */

  return new Object({
    "id": this.id,
    "items": this.items
  });

}

export { Container };
