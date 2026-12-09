import { Canvas } from "../rendering/canvas.js";
import { ImageLoader } from "../rendering/image-loader.js";
import { Position } from "../core/position.js";

const Slot = function(element, index) {

  /*
   * Class Slot
   * Container for a slot that contains an item
   */

  // Can have an item
  this.item = null;

  // DOM elements
  this.element = element;
  this.element.setAttribute("data-slot-index", index);
  this.canvas = new Canvas(element.firstElementChild, ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE);

}

Slot.createNewElement = function() {

  /*
   * Slot.createNewElement
   * Creates a new slot prototype for the DOM template
   */

  return document.getElementById("slot-prototype").content.firstElementChild.cloneNode(true);

}

Slot.prototype.getElement = function() {

  /*
   * Slot.getElement
   * Returns the DOM element of the slot
   */

  return this.element;

}

Slot.prototype.setItem = function(item) {

  /*
   * Slot.setItem
   * Sets an item to the slot
   */

  this.item = item;

}

Slot.prototype.getItem = function() {

  /*
   * Slot.getItem
   * Returns the item in a slot (or null)
   */

  return this.item;

}

Slot.prototype.drawSlot = function(key) {

  /*
   * Slot.drawSlot
   * Draws the background image of the slot
   */

  // Get the background image and draw it
  let { src, x, y } = gameClient.interface.imageLoader.getSlot(key);

  // Clear and draw the source sprite
  this.canvas.context.drawImage(
    src,
    x, y,
    ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE,
    0, 0,
    ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE
  );

}

Slot.prototype.drawItem = function(item) {

  /*
   * Slot.drawItem
   * Draws the SPRITE_SIZE item sprite centred within the larger slot canvas
   */

  let inset = 0.5 * (ImageLoader.SLOT_SIZE - SPRITE_SIZE);

  this.canvas.context.save();
  this.canvas.context.translate(inset, inset);
  this.canvas.drawSprite(item, new Position(0, 0));
  this.canvas.context.restore();

}

Slot.prototype.render = function(background) {

  /*
   * Slot.render
   * Renders the slot
   */

  this.canvas.clear();
  this.setCountString("");

  let item = this.getItem();

  // Skip when empty
  if(item === null) {
    return this.drawSlot(background);
  }
  
  // Draw the sprite to the slow canvas
  this.drawSlot(ImageLoader.ITEM);
  this.drawItem(item);
  
  // If the item is stackable we should update the count as well
  if(item.getCount() > 1 && item.isStackable()) {
    return this.setCountString(item.getCount());
  } else if(item.isChargeable() && item.getSubtype() > 1) {
    return this.setCountString(item.getSubtype());
  }

}

Slot.prototype.renderMailbox = function() {

  /*
   * Slot.renderKey
   * Renders a slot of the keyring where every item is a key
   */

  this.render(ImageLoader.MAILBOX);

}

Slot.prototype.renderKey = function() {

  /*
   * Slot.renderKey
   * Renders a slot of the keyring where every item is a key
   */

  this.render(ImageLoader.KEY);

  let item = this.getItem();

  if(item === null) {
    return;
  }

  // The key number lives in the subtype slot, not a stack count; zero opens nothing
  if(item.getSubtype() === 0) {
    return;
  }

  this.setCountString(item.getSubtype());

}

Slot.prototype.setCountString = function(count) {

  /*
   * Slot.setCountString
   * Sets the count DOM element to the passed value
   */

  this.element.lastElementChild.textContent = String(count);

}

export { Slot };
