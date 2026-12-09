import { Modal } from "./modal.js";
import { Canvas } from "../../rendering/canvas.js";
import { SpriteBuffer } from "../../rendering/sprite-buffer.js";
import { OutfitChangePacket } from "../../network/protocol.js";
import { Position } from "../../core/position.js";
import { OUTFIT_COLORS } from "../../entities/outfit.js";

const OutfitModal = function(id) {

  /*
   * Class OutfitModal
   * Wrapper for the change outfit modal
   */

  // Inherits from modal
  Modal.call(this, id);

  // Create the palette before attaching its delegated event listener
  this.__createColorPicker();

  // Attach listeners to buttons
  this.__addEventListeners();

  // Default state and parameters
  this.__spriteBuffer = new SpriteBuffer(2);

  // Two tiles wide and high so that large (64x64) creatures fit on the preview
  this.__canvas = new Canvas(this.getElement("#outfit-example"), 2 * SPRITE_SIZE, 2 * SPRITE_SIZE);
  this.__outfit = null;
  this.__outfitIndex = 0;
  this.__faceDirection = 0;

}

OutfitModal.prototype = Object.create(Modal.prototype);
OutfitModal.prototype.constructor = OutfitModal;

OutfitModal.prototype.handleOpen = function(options) {

  /*
   * OutfitModal.handleOpen
   * Implements the modal open callback
   */

  // Copy over the current player outfit
  this.__outfit = gameClient.player.outfit.copy();
  this.__faceDirection = CONST.DIRECTION.SOUTH;

  // Default selection of the head section
  this.getElement("input[name='outfit-section'][value='head']").checked = true;

  // Get the index from the array
  this.__outfitIndex = this.__getIndex(gameClient.player.availableOutfits, this.__outfit.id);

  this.getElement("#outfit-span").textContent = this.__getSelectedOutfitName();

  // Clear the spritebuffer and the canvas before drawing the updated preview outfit
  this.__renderOutfit();

}

OutfitModal.prototype.handleConfirm = function() {

  /*
   * OutfitModal.handleConfirm
   * Implements the modal confirm callback
   */

  // Check if the outfit is different from what the player is currenly wearing
  if(!gameClient.player.outfit.equals(this.__outfit)) {
    gameClient.send(new OutfitChangePacket(this.__outfit));
  }

  return true;

}

OutfitModal.prototype.handleRender = function() {

  /*
   * OutfitModal.handleRender
   * Callback function fired when the modal is opened and being rendered
   */

  // If animation is requested: update the outfit
  if(this.getElement("#checkbox-animate-outfit").checked) {
    this.__renderOutfit();
  }

}

OutfitModal.prototype.__createColorPicker = function() {

  /*
   * OutfitModal.__createColorPicker
   * Creates color picker buttons from the shared outfit color table
   */

  let colorElementWrapper = this.element.querySelector(".outfit-color-picker");

  let colorElements = OUTFIT_COLORS.map(function(color, index) {

    let element = document.createElement("button");

    let red = color & 0xFF;
    let green = (color >>> 8) & 0xFF;
    let blue = (color >>> 16) & 0xFF;

    element.dataset.index = index;
    element.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

    return element;

  });

  colorElementWrapper.replaceChildren(...colorElements);

}

OutfitModal.prototype.__addEventListeners = function() {

  /*
   * OutfitModal.__addEventListeners
   * Adds the necessary event listeners to the modal
   */

  // Add the listener to the color elements
  let colorElementWrapper = this.element.querySelector(".outfit-color-picker");
  colorElementWrapper.addEventListener("click", this.__handleChangeOutfitColor.bind(this));

  // Checkboxes for addons and flag for mounted
  this.getElement("#checkbox-animate-outfit").addEventListener("change", this.__renderOutfit.bind(this));

  // Button to rotate the outfit
  this.getElement("#rotate-outfit").addEventListener("click", this.__handleRotateOutfit.bind(this));

  // Buttons to change the outfit type (increment & decrement)
  this.getElement("#left-outfit").addEventListener("click", this.__handleSelectOutfit.bind(this, -1));
  this.getElement("#right-outfit").addEventListener("click", this.__handleSelectOutfit.bind(this, 1));

}

OutfitModal.prototype.__getIndex = function(input, id) {

  /*
   * OutfitModal.__getIndex
   * Linear search to find the mount in the list of available mounts
   */

  for(let i = 0; i < input.length; i++) {
    if(input[i].id === id) {
      return i;
    }
  }

  // Not found
  return 0;

}

OutfitModal.prototype.__getSelectedOutfitName = function() {

  /*
   * OutfitModal.__getSelectedOutfitName
   * Returns the name of the currently selected outfit as received from the server
   */

  let outfit = gameClient.player.availableOutfits[this.__outfitIndex];

  if(outfit === undefined) {
    return "Unknown";
  }

  return outfit.name;

}

OutfitModal.prototype.__handleSelectOutfit = function(value) {

  /*
   * OutfitModal.__handleSelectOutfit
   * Selects a new outfit
   */

  // Wrap around
  this.__outfitIndex += value;
  this.__outfitIndex = this.__outfitIndex < 0 ? (gameClient.player.availableOutfits.length - 1) : this.__outfitIndex;
  this.__outfitIndex = this.__outfitIndex % gameClient.player.availableOutfits.length;

  this.__outfit.id = gameClient.player.availableOutfits[this.__outfitIndex].id;

  // Update the HTML
  this.getElement("#outfit-span").textContent = this.__getSelectedOutfitName();

  this.__renderOutfit();

}

OutfitModal.prototype.__handleRotateOutfit = function(event) {

  /*
   * OutfitModal.__handleRotateOutfit
   * Rotates the preview outfit
   */

  this.__faceDirection++;
  this.__faceDirection = this.__faceDirection % 4;

  this.__renderOutfit();

}

OutfitModal.prototype.__setOutfitDetail = function(section, index) {

  /*
   * OutfitModal.__setOutfitDetail
   * Changes the appropriate internal outfit attribute
   */

  switch(section) {
    case "head":
      this.__outfit.setHead(index);
      break;
    case "body":
      this.__outfit.setBody(index);
      break;
    case "legs":
      this.__outfit.setLegs(index);
      break;
    case "feet":
      this.__outfit.setFeet(index);
      break;
  }

  this.__renderOutfit();

}

OutfitModal.prototype.__handleChangeOutfitColor = function(event) {

  /*
   * OutfitModal.__handleChangeOutfitColor
   * Handles internal event when a change outfit is clicked
   */

  let index = event.target.getAttribute("data-index");

  if(index === null) {
    return;
  }

  // The checked radio picks which part (head, body, legs, feet) is recolored
  let section = this.getElement("input[name='outfit-section']:checked").value;

  this.__setOutfitDetail(section, Number(index));

}

OutfitModal.prototype.__renderOutfit = function() {

  /*
   * OutfitModal.__renderOutfit
   * Renders the currently previewed outfit to the preview canvas TODO
   */

  let item, characterFrame;
  let outfitObject = this.__outfit.getDataObject();

  if(outfitObject === null) {
    return;
  }

  // Render preview
  if(!this.getElement("#checkbox-animate-outfit").checked) {
    item = outfitObject.getFrameGroup(0);
    characterFrame = 0;
  } else {
    item = outfitObject.getFrameGroup(1);
    characterFrame = item.getAlwaysAnimatedFrame();
  }

  // Whether the sprite has a mount
  let pattern = new Position(this.__faceDirection, 0, 0);

  // Clear the spritebuffer and the canvas before drawing the updated preview outfit
  this.__canvas.clear();
  this.__spriteBuffer.clear();

  // The creature is anchored on its bottom-right tile: offset the draw position by
  // half the creature dimensions to center both small (32x32) and large (64x64)
  // creatures on the two-tile preview canvas
  let position = new Position(item.getWidth() / 2, item.getHeight() / 2);

  // Hook in to the internal drawing routine with some settings
  this.__canvas.internalDrawCharacter(
    this.__spriteBuffer,
    this.__outfit,
    position,
    item,
    characterFrame,
    pattern
  );

}

export { OutfitModal };
