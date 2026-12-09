import { Item } from "./item.js";
import { Tile } from "../world/tile.js";

const Hangable = function(id) {

  /*
   * Class Hangable
   * Wrapper for items that can be mounted on walls
   */

  Item.call(this, id);

}

Hangable.prototype = Object.create(Item.prototype);
Hangable.prototype.constructor = Hangable;

Hangable.prototype.getWallForm = function(item) {

  /*
   * Hangable.getWallForm
   * Returns the configured wall form for an item's orientation
   */

  if(item === null) {
    return null;
  }

  let prototype = item.getPrototype();

  if(prototype.isHorizontal()) {
    return this.getAttribute("horizontal");
  }

  if(prototype.isVertical()) {
    return this.getAttribute("vertical");
  }

  return null;

}

Hangable.prototype.handleUseWith = function(player, source, sourceIndex, target, targetIndex) {

  /*
   * Hangable.handleUseWith
   * Hangs a portable item on a horizontal or vertical wall
   */

  if(!this.isPickupable() || !(target instanceof Tile)) {
    return;
  }

  let id = this.getWallForm(target.peekIndex());

  if(id === null) {
    return player.sendCancelMessage("You cannot hang this here.");
  }

  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return;
  }

  // Remove the portable item from its parent and add its mounted form to the wall
  this.consume(1);
  target.addThing(thing);

  return true;

}

Hangable.prototype.handleUse = function(player) {

  /*
   * Hangable.handleUse
   * Takes a mounted item down and restores its portable form
   */

  let id = this.getAttribute("transformTo");

  if(id === null) {
    return;
  }

  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return;
  }

  // Keep the mounted item in place when the player cannot carry its portable form
  if(!player.canAddThing(thing)) {
    return player.sendCancelMessage("There is not enough room.");
  }

  // Add and remove it
  if(player.addThing(thing)) {
    this.remove();
  }

  return true;

}

export { Hangable };
