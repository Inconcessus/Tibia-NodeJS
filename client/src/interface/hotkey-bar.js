import { Canvas } from "../rendering/canvas.js";
import { Item } from "../entities/item.js";
import { FluidThing } from "../entities/fluid-container.js";
import { Position } from "../core/position.js";

const HotkeyBar = function(hotkeys) {

  /*
   * Class HotkeyBar
   * Clickable representation of the function-key shortcuts below the gamescreen, paged over the sets
   */

  this.hotkeys = hotkeys;

  // The set currently shown on the bar, paged with the previous/next buttons
  this.currentSet = 0;

  // The DOM elements
  this.element = document.getElementById("hotkey-bar");
  this.buttons = Array.from(this.element.querySelectorAll("button[data-hotkey-index]"));

  // The canvas of each button that shows its assigned item: rendered once the sprites are loaded
  this.canvases = new Map();

  for(let button of this.buttons) {
    this.canvases.set(button, new Canvas(button.querySelector(".hotkey-item"), SPRITE_SIZE, SPRITE_SIZE));
  }

  this.element.addEventListener("click", this.handleClick.bind(this));

}

HotkeyBar.prototype.handleClick = function(event) {

  /*
   * HotkeyBar.handleClick
   * Pages between sets when a nav button is clicked, else fires the clicked function-key action
   */

  // The previous/next buttons page between the hotkey sets
  let nav = event.target.closest("button[data-hotkey-nav]");

  if(nav !== null && nav.dataset.hotkeyNav === "next") {
    return this.changeSet(1);
  }

  if(nav !== null) {
    return this.changeSet(-1);
  }

  let button = event.target.closest("button[data-hotkey-index]");

  if(button === null) {
    return;
  }

  let index = Number(button.dataset.hotkeyIndex);

  // Assigned messages use the same pathway as their keyboard shortcuts
  return this.hotkeys.handleKey(this.currentSet, index);

}

HotkeyBar.prototype.getDropIndex = function(event) {

  /*
   * HotkeyBar.getDropIndex
   * Returns the function key of the button a drag is released over, or null
   */

  let element = document.elementFromPoint(event.clientX, event.clientY);

  if(element === null) {
    return null;
  }

  let button = element.closest("#hotkey-bar button[data-hotkey-index]");

  if(button === null) {
    return null;
  }

  return Number(button.dataset.hotkeyIndex);

}

HotkeyBar.prototype.assignItem = function(index, item) {

  /*
   * HotkeyBar.assignItem
   * Assigns a dragged item to a function key of the shown set so pressing it uses an item of that kind
   */

  // Only things that can be carried can be used from an open container
  if(item === null || !item.isPickupable()) {
    return;
  }

  this.hotkeys.setItem(this.currentSet, index, item);
  this.hotkeys.save();
  this.render();

}

HotkeyBar.prototype.changeSet = function(delta) {

  /*
   * HotkeyBar.changeSet
   * Moves the shown set by the delta, wrapping around the ends
   */

  let count = this.hotkeys.NUMBER_OF_SETS;

  this.currentSet = (this.currentSet + delta + count) % count;
  this.render();

}

HotkeyBar.prototype.render = function() {

  /*
   * HotkeyBar.render
   * Updates the buttons from the assignments of the shown set
   */

  for(let button of this.buttons) {
    this.renderButton(button);
  }

}

HotkeyBar.prototype.renderButton = function(button) {

  /*
   * HotkeyBar.renderButton
   * Shows the assigned message, or only the assigned item (greyed when no open container holds it), or the key name
   */

  let index = Number(button.dataset.hotkeyIndex);
  let message = this.hotkeys.getMessage(this.currentSet, index);
  let binding = this.hotkeys.getItem(this.currentSet, index);
  let canvas = this.canvases.get(button);

  button.classList.toggle("assigned", message !== null);
  button.classList.toggle("item", binding !== null);
  button.classList.toggle("missing", binding !== null && gameClient.player.containerSystem.findItem(binding) === null);

  if(message === null) {
    button.querySelector(".hotkey-label").textContent = this.hotkeys.getLabel(this.currentSet, index);
  } else {
    button.querySelector(".hotkey-label").textContent = message;
  }

  canvas.clear();

  if(binding !== null) {
    canvas.drawSprite(this.createItem(binding), new Position(0, 0));
  }

}

HotkeyBar.prototype.createItem = function(binding) {

  /*
   * HotkeyBar.createItem
   * Returns the item to draw for a binding: a vial is drawn holding its bound fluid
   */

  if(binding.fluid === null) {
    return new Item(binding.id);
  }

  return new FluidThing(binding.id, binding.fluid);

}

export { HotkeyBar };
