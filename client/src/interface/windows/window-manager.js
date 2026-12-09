import { SkillWindow } from "./window-skill.js";
import { FriendWindow } from "./window-friend.js";
import { BattleWindow } from "./window-battle.js";
import { InteractiveWindow } from "./window.js";
import { SettingsWindow } from "./window-settings.js";
import { EquipmentWindow } from "./window-equipment.js";
import { Draggable } from "../draggable.js";

const WindowManager = function() {

  /*
   * Class WindowManager
   * Manages all windows (e.g., containers, minimap, equipment)
   */

  // Default windows
  this.windows = new Map();

  this.addPermanentWindow("skill-window", SkillWindow);
  this.addPermanentWindow("friend-window", FriendWindow);
  this.addPermanentWindow("battle-window", BattleWindow);
  this.addPermanentWindow("equipment-window", EquipmentWindow);
  this.addPermanentWindow("vitals-window", InteractiveWindow);
  this.addPermanentWindow("minimap-window", InteractiveWindow);
  this.addPermanentWindow("settings-window", SettingsWindow);
  this.addPermanentWindow("controls-window", InteractiveWindow);

  // The column stacks on the interface
  this.stacks = document.getElementsByClassName("column");

}

WindowManager.prototype.addPermanentWindow = function(id, Class) {

  /*
   * WindowManager.addPermanentWindow
   * Adds a permanently available window to memory and removes it from the DOM
   */

  let element = document.getElementById(id);
  let interactiveWindow = new Class(element);

  this.addEventListeners(interactiveWindow);
  this.windows.set(id, interactiveWindow);

  // Do not show it in the DOM
  element.remove();

}

WindowManager.prototype.init = function() {

  /*
   * WindowManager.init
   * Restores the saved window layout, or opens the default windows
   */

  // A layout saved in a previous session takes precedence over the defaults
  if(this.restoreLayout()) {
    return;
  }

  // Open these windows by default
  this.openWindow(this.windows.get("minimap-window"));
  this.openWindow(this.windows.get("settings-window"));
  this.openWindow(this.windows.get("equipment-window"));
  this.openWindow(this.windows.get("vitals-window"));

  // The touch controls need two fingers (hold a button, point on screen), so they
  // only earn their place on a touch device; a mouse keeps the keyboard instead
  if(this.isTouchDevice()) {
    this.openWindow(this.windows.get("controls-window"));
  }

}

WindowManager.prototype.saveLayout = function() {

  /*
   * WindowManager.saveLayout
   * Persists the column layout of the permanent windows so a refresh restores it
   */

  let layout = new Array();

  for(let stack of this.stacks) {
    layout.push(this.serializeColumn(stack));
  }

  localStorage.setItem("layout", JSON.stringify(layout));

}

WindowManager.prototype.serializeColumn = function(stack) {

  /*
   * WindowManager.serializeColumn
   * Records the ordered permanent windows in a column and their minimized state.
   * Transient windows (e.g. containers) are not in the registry and are skipped
   */

  let entries = new Array();

  for(let element of stack.children) {

    if(!this.windows.has(element.id)) {
      continue;
    }

    entries.push({
      "id": element.id,
      "minimized": this.windows.get(element.id).isMinimized()
    });

  }

  return entries;

}

WindowManager.prototype.restoreLayout = function() {

  /*
   * WindowManager.restoreLayout
   * Applies a saved layout from storage, returning whether one was restored
   */

  let state = localStorage.getItem("layout");

  if(state === null) {
    return false;
  }

  // A malformed layout is discarded so the defaults can take over
  try {
    this.applyLayout(JSON.parse(state));
    return true;
  } catch {
    localStorage.removeItem("layout");
    return false;
  }

}

WindowManager.prototype.applyLayout = function(layout) {

  /*
   * WindowManager.applyLayout
   * Opens each saved window in its saved column, order and minimized state
   */

  for(let index = 0; index < layout.length; index++) {

    let stack = this.stacks[index];

    if(stack === undefined) {
      continue;
    }

    for(let entry of layout[index]) {
      this.restoreWindow(stack, entry);
    }

  }

}

WindowManager.prototype.restoreWindow = function(stack, entry) {

  /*
   * WindowManager.restoreWindow
   * Opens one saved window into a column, skipping any unknown identifier
   */

  if(!this.windows.has(entry.id)) {
    return;
  }

  let interactiveWindow = this.windows.get(entry.id);

  stack.appendChild(interactiveWindow.getWindowElement());
  interactiveWindow.open();
  interactiveWindow.setMinimized(entry.minimized);

}

WindowManager.prototype.isTouchDevice = function() {

  /*
   * WindowManager.isTouchDevice
   * Returns whether the primary pointer is coarse, as on a phone or tablet
   */

  return window.matchMedia("(pointer: coarse)").matches;

}

WindowManager.prototype.toggle = function(id) {

  /*
   * WindowManager.toggle
   * Toggles one of the existing windows
   */

  if(!this.windows.has(id)) {
    return;
  }

  let interactiveWindow = this.windows.get(id);

  // Check if it already exists in the stack: if so, close it
  for(let stack of this.stacks) {
    if(Array.from(stack.children).includes(interactiveWindow.element)) {
      interactiveWindow.remove();
      this.saveLayout();
      return;
    }
  }

  // Open the window
  this.openWindow(interactiveWindow);
  this.saveLayout();

  document.activeElement.blur();

}

WindowManager.prototype.getWindow = function(name) {

  /*
   * WindowManager.getWindow
   * Returns the window of a particular identifier
   */

  // Does not exist
  if(!this.windows.has(name)) {
    return null;
  }

  return this.windows.get(name);

}

WindowManager.prototype.addEventListeners = function(interactiveWindow) {

  /*
   * WindowManager.addEventListeners
   * Makes a window reorderable by dragging its header and persists the layout
   * whenever it is closed or minimized
   */

  new Draggable(interactiveWindow.header, this);

  // Closing or minimizing changes the layout that survives a refresh
  interactiveWindow.on("close", this.saveLayout.bind(this));
  interactiveWindow.on("minimize", this.saveLayout.bind(this));

}

WindowManager.prototype.openWindow = function(interactiveWindow) {

  /*
   * WindowManager.openWindow
   * Opens a window on the columns
   */

  // Get an available column
  let column = gameClient.interface.getAvailableColumn();

  if(column === null) {
    return;
  }

  // Add to the column
  column.appendChild(interactiveWindow.getWindowElement());

  // Open and add
  interactiveWindow.open();

}

WindowManager.prototype.closeAll = function() {

  /*
   * WindowManager.closeAll
   * Closes all the opened windows
   */

  // Close all permanent windows and remove from DOM
  for(let interactiveWindow of this.windows.values()) {
    interactiveWindow.remove();
  }

}

WindowManager.prototype.canDrag = function(event) {

  /*
   * WindowManager.canDrag
   * Header buttons stay ordinary clicks; the rest of the header drags
   */

  return event.target.tagName !== "BUTTON";

}

WindowManager.prototype.startDrag = function(handle) {

  /*
   * WindowManager.startDrag
   * Picks up the window whose header is being dragged
   */

  let windowElement = handle.closest(".window");

  if(windowElement === null) {
    return null;
  }

  // Ghost the window and stop it hit-testing so the column below is exposed
  windowElement.style.opacity = 0.25;
  windowElement.style.pointerEvents = "none";

  return windowElement;

}

WindowManager.prototype.moveDrag = function(dragElement, event, below) {

  /*
   * WindowManager.moveDrag
   * Reorders the dragged window beneath the pointer
   */

  if(below === null) {
    return;
  }

  this.moveWindowAtPoint(dragElement, below, event.clientY);

}

WindowManager.prototype.endDrag = function(dragElement) {

  /*
   * WindowManager.endDrag
   * Restores the window after a reorder drag and persists the new order
   */

  dragElement.style.opacity = 1;
  dragElement.style.pointerEvents = "";

  this.saveLayout();

}

WindowManager.prototype.dropOnColumn = function(dragElement, element, clientY) {

  /*
   * WindowManager.dropOnColumn
   * Called when the window is dropped over a column
   */

  let children = Array.from(element.children);

  // No children in the stack
  if(children.length === 0) {
    return element.append(dragElement);
  }

  // If cursor is below the last child: append it
  let { bottom } = element.lastElementChild.getBoundingClientRect();

  if(clientY > bottom) {
    return element.append(dragElement);
  }

}

WindowManager.prototype.dropOnWindow = function(dragElement, element, clientY) {

  /*
   * WindowManager.dropOnWindow
   * Called when the window is dragged over another window
   */

  // Run up the dropped area to get the window being swapped
  element = element.closest(".window");

  if(element === null || element.parentElement === null || !element.parentElement.classList.contains("column")) {
    return;
  }

  // Nothing to do if the same element is being hovered on
  if(element === dragElement) {
    return;
  }

  let { top, height } = element.getBoundingClientRect();
  let midpoint = top + (height / 2);

  // Commit to swapping the windows based on cursor position
  if(clientY < midpoint) {
    if(dragElement !== element.previousSibling) {
      element.parentNode.insertBefore(dragElement, element);
    }
  } else {
    if(dragElement !== element.nextSibling) {
      element.parentNode.insertBefore(dragElement, element.nextSibling);
    }
  }

}

WindowManager.prototype.moveWindowAtPoint = function(dragElement, element, clientY) {

  /*
   * WindowManager.moveWindowAtPoint
   * Reorders the dragged window at a pointer position
   */

  if(element.classList.contains("column")) {
    this.dropOnColumn(dragElement, element, clientY);
    return;
  }

  this.dropOnWindow(dragElement, element, clientY);

}

export { WindowManager };
