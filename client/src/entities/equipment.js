import { Container } from "./container.js";
import { ImageLoader } from "../rendering/image-loader.js";
import { Slot } from "../interface/slot.js";
import { TradeBox } from "./trade-box.js";

const Equipment = function() {

  /*
   * Class Equipment
   * Wrapper for the player equipped equipment
   */

  // Equipment has hardcoded identifier of zero
  this.cid = CONST.CONTAINER.EQUIPMENT;

  // Keep track of all slots
  this.slots = new Map();

  // Add all slots and references
  this.slots.set(CONST.EQUIPMENT.HELMET, this.referenceSlotDOM(CONST.EQUIPMENT.HELMET, "head-slot"));
  this.slots.set(CONST.EQUIPMENT.ARMOR, this.referenceSlotDOM(CONST.EQUIPMENT.ARMOR, "armor-slot"));
  this.slots.set(CONST.EQUIPMENT.LEGS, this.referenceSlotDOM(CONST.EQUIPMENT.LEGS, "legs-slot"));
  this.slots.set(CONST.EQUIPMENT.BOOTS, this.referenceSlotDOM(CONST.EQUIPMENT.BOOTS, "boots-slot"));
  this.slots.set(CONST.EQUIPMENT.RIGHT, this.referenceSlotDOM(CONST.EQUIPMENT.RIGHT, "right-slot"));
  this.slots.set(CONST.EQUIPMENT.LEFT, this.referenceSlotDOM(CONST.EQUIPMENT.LEFT, "left-slot"));
  this.slots.set(CONST.EQUIPMENT.BACKPACK, this.referenceSlotDOM(CONST.EQUIPMENT.BACKPACK, "backpack-slot"));
  this.slots.set(CONST.EQUIPMENT.NECKLACE, this.referenceSlotDOM(CONST.EQUIPMENT.NECKLACE, "shoulder-slot"));
  this.slots.set(CONST.EQUIPMENT.RING, this.referenceSlotDOM(CONST.EQUIPMENT.RING, "ring-slot"));
  this.slots.set(CONST.EQUIPMENT.QUIVER, this.referenceSlotDOM(CONST.EQUIPMENT.QUIVER, "quiver-slot"));

  // Box for trading
  this.tradebox = new TradeBox({"cid": CONST.CONTAINER.TRADE, "weight": 0, "items": []});

}

Equipment.prototype = Object.create(Container.prototype);
Equipment.prototype.constructor = Equipment;

Equipment.prototype.peekIndex = function(index) {

  /*
   * Equipment.peekIndex
   * Peeks for the item at the given slot
   */

  return this.slots.get(index).getItem();

}

Equipment.prototype.setItems = function(equipment) {

  /*
   * Equipment.setItems
   * Sets the stored equipment to the equipment
   */

  // Set all slots from the data object
  this.slots.get(CONST.EQUIPMENT.HELMET).setItem(equipment.helmet);
  this.slots.get(CONST.EQUIPMENT.ARMOR).setItem(equipment.armor);
  this.slots.get(CONST.EQUIPMENT.LEGS).setItem(equipment.legs);
  this.slots.get(CONST.EQUIPMENT.BOOTS).setItem(equipment.boots);
  this.slots.get(CONST.EQUIPMENT.RIGHT).setItem(equipment.right);
  this.slots.get(CONST.EQUIPMENT.LEFT).setItem(equipment.left);
  this.slots.get(CONST.EQUIPMENT.BACKPACK).setItem(equipment.backpack);
  this.slots.get(CONST.EQUIPMENT.NECKLACE).setItem(equipment.necklace);
  this.slots.get(CONST.EQUIPMENT.RING).setItem(equipment.ring);
  this.slots.get(CONST.EQUIPMENT.QUIVER).setItem(equipment.quiver);

}

Equipment.prototype.referenceSlotDOM = function(index, id) {

  /*
   * Equipment.referenceSlotDOM
   * Creates the slot DOM for the equipment
   */

  // Create new slots for the equipment
  return new Slot(document.getElementById(id), index);

}

Equipment.prototype.getBackgroundImage = function(id) {

  /*
   * Equipment.getBackgroundImage
   * Returns the background image for each container slot
   */

  switch(id) {
    case CONST.EQUIPMENT.BACKPACK: return ImageLoader.BACKPACK;
    case CONST.EQUIPMENT.HELMET: return ImageLoader.HELMET;
    case CONST.EQUIPMENT.ARMOR: return ImageLoader.ARMOR;
    case CONST.EQUIPMENT.LEGS: return ImageLoader.LEGS;
    case CONST.EQUIPMENT.BOOTS: return ImageLoader.BOOTS;
    case CONST.EQUIPMENT.RIGHT: return ImageLoader.RIGHT;
    case CONST.EQUIPMENT.LEFT: return ImageLoader.LEFT;
    case CONST.EQUIPMENT.NECKLACE: return ImageLoader.NECKLACE;
    case CONST.EQUIPMENT.RING: return ImageLoader.RING;
    case CONST.EQUIPMENT.QUIVER: return ImageLoader.QUIVER;
    default: ImageLoader.ITEM;
  }

}

Equipment.prototype.render = function() {

  /*
   * Equipment.render
   * Renders the equipment to the graphical user interface
   */

  // Go over each slot
  for(let [ key, slot ] of this.slots) {
    slot.render(this.getBackgroundImage(key));
  }

}

export { Equipment };
