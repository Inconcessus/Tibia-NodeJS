import { Modal } from "./modal.js";
import { Item } from "../../entities/item.js";
import { ImageLoader } from "../../rendering/image-loader.js";
import { Position } from "../../core/position.js";
import { Canvas } from "../../rendering/canvas.js";

const MoveItemModal = function(element) {

  /*
   * Class MoveItemModal
   * Wrapper for the modal that can move an item
   */

  // Inherit from modal
  Modal.call(this, element);

  // Reference the canvas to show the preview of what is being moved
  this.__canvas = new Canvas("move-count-sprite", ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE);

  // Specific HTML elements
  this.__slider = this.getElement("#item-amount");
  this.__input = this.getElement("#item-amount-input");
  this.__output = this.getElement("#item-count");

  // Sliding the slider or typing in the field both drive the selected count
  this.__slider.addEventListener("input", this.__changeSelectedCount.bind(this));
  this.__input.addEventListener("input", this.__changeTypedCount.bind(this));

  // State properties of the modal
  this.__properties = null;
  this.__count = null;

}

MoveItemModal.prototype = Object.create(Modal.prototype);
MoveItemModal.prototype.constructor = MoveItemModal;

MoveItemModal.prototype.handleOpen = function(properties) {

  /*
   * MoveItemModal.handleOpen
   * Callback fired when the modal is opened that focuses the amount selection
   */

  // Focus on the amount selection
  this.getElement("#item-amount").focus();

  this.__properties = properties;
  
  this.__count = properties.item.getCount();

  // Set the current count and maximum on both the slider and the number field
  this.__slider.value = this.__slider.max = this.__count;
  this.__input.value = this.__input.max = this.__count;

  this.__redrawModal();

}

MoveItemModal.prototype.handleConfirm = function() {

  /*
   * MoveItemModal.handleConfirm
   * Resolves open() with the selected count; the caller performs the actual move
   */

  return this.__count;

}

MoveItemModal.prototype.__redrawModal = function() {

  /*
   * MoveItemModal.__redrawModal
   * Internal function to redraw the modal (canvas, count) after a new selection is made
   */

  // Set the count
  this.__output.textContent = this.__count;

  // Create a temporary fake item class with the new count
  let item = new Item(this.__properties.item.id, this.__count);

  let { src, x, y } = gameClient.interface.imageLoader.getSlot(ImageLoader.ITEM);

  this.__canvas.clear();
  this.__canvas.context.drawImage(
    src,
    x, y,
    ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE,
    0, 0,
    ImageLoader.SLOT_SIZE, ImageLoader.SLOT_SIZE
  );

  // Centre the item sprite within the larger slot background
  let inset = 0.5 * (ImageLoader.SLOT_SIZE - SPRITE_SIZE);

  this.__canvas.context.save();
  this.__canvas.context.translate(inset, inset);
  this.__canvas.drawSprite(item, new Position(0, 0));
  this.__canvas.context.restore();

}

MoveItemModal.prototype.__changeSelectedCount = function() {

  /*
   * MoveItemModal.__changeSelectedCount
   * Callback fired when the slider is slid and the selected count changes
   */

  let amount = Number(this.__slider.value);

  // When shift is pressed snap to steps of 10, except at the maximum
  if(gameClient.keyboard.isShiftDown() && amount !== Number(this.__slider.max)) {
    amount = Math.round(amount / 10) * 10;
  }

  this.__setCount(amount);

}

MoveItemModal.prototype.__changeTypedCount = function() {

  /*
   * MoveItemModal.__changeTypedCount
   * Callback fired when a count is typed into the number field
   */

  // Ignore an empty field while the user is still typing
  if(this.__input.value === "") {
    return;
  }

  this.__setCount(Number(this.__input.value));

}

MoveItemModal.prototype.__setCount = function(amount) {

  /*
   * MoveItemModal.__setCount
   * Clamps the amount and syncs the slider, number field, and preview to it
   */

  this.__count = amount.clamp(1, Number(this.__slider.max));

  // Keep the slider and number field in agreement with the selected count
  this.__slider.value = this.__count;
  this.__input.value = this.__count;

  this.__redrawModal();

}

export { MoveItemModal };
