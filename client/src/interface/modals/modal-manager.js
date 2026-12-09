import { OutfitModal } from "./modal-outfit.js";
import { MoveItemModal } from "./modal-move-item.js";
import { ChatModal } from "./modal-chat.js";
import { SettingsModal } from "./modal-settings.js";
import { EnterNameModal } from "./modal-enter-name.js";
import { TextModal } from "./modal-text.js";
import { Modal } from "./modal.js";
import { CreateAccountModal } from "./modal-create-account.js";
import { CreateCharacterModal } from "./modal-create-character.js";
import { ReadableModal } from "./modal-readable.js";
import { CharacterModal } from "./modal-character.js";
import { TradeModal } from "./modal-trade.js";
import { TradeboxModal } from "./modal-trade-box.js";
import { HotkeyModal } from "./modal-hotkeys.js";
import { IgnoreModal } from "./modal-ignore.js";
import { ErrorModal } from "./modal-error.js";
import { Draggable } from "../draggable.js";

const ModalManager = function() {

  /*
   * Class ModalManager
   * Manager for all modal modals that can be opened
   */

  // The currently opened modal and the resolver for its pending open() promise
  this.openedModal = null;
  this.__resolve = null;

  this.modals = new Map();

  this.modals.set("outfit-modal", new OutfitModal("outfit-modal"));
  this.modals.set("move-item-modal", new MoveItemModal("move-item-modal"));
  this.modals.set("chat-modal", new ChatModal("chat-modal"));
  this.modals.set("settings-modal", new SettingsModal("settings-modal"));
  this.modals.set("enter-name-modal", new EnterNameModal("enter-name-modal"));
  this.modals.set("death-modal", new Modal("death-modal"));
  this.modals.set("confirm-modal", new Modal("confirm-modal"));
  this.modals.set("floater-connecting", new TextModal("floater-connecting"));
  this.modals.set("settings-box", new Modal("settings-box"));
  this.modals.set("floater-enter", new Modal("floater-enter"));
  this.modals.set("floater-create", new CreateAccountModal("floater-create"));
  this.modals.set("information-modal", new Modal("information-modal"));
  this.modals.set("readable-modal", new ReadableModal("readable-modal"));
  this.modals.set("character-modal", new CharacterModal("character-modal"));
  this.modals.set("create-character-modal", new CreateCharacterModal("create-character-modal"));
  this.modals.set("trade-modal", new TradeModal("trade-modal"));
  this.modals.set("trade-box-modal", new TradeboxModal("trade-box-modal"));
  this.modals.set("hotkey-modal", new HotkeyModal("hotkey-modal"));
  this.modals.set("ignore-modal", new IgnoreModal("ignore-modal"));
  this.modals.set("error-modal", new ErrorModal("error-modal"));

  this.initEventListeners();

}

ModalManager.prototype.initEventListeners = function() {

  /*
   * ModalManager.initEventListeners
   * Adds event listeners to the modals
   */

  // Main login window buttons
  document.getElementById("open-chat-modal").addEventListener("click", this.open.bind(this, "chat-modal"));
  document.getElementById("information").addEventListener("click", this.open.bind(this, "information-modal"));
  document.getElementById("login-info").addEventListener("click", this.open.bind(this, "floater-enter"));
  document.getElementById("create-account").addEventListener("click", this.open.bind(this, "floater-create"));
  document.getElementById("settings").addEventListener("click", this.open.bind(this, "settings-box"));

  // Each modal is moved freely by dragging its header
  for(let element of document.querySelectorAll(".modal-header")) {
    new Draggable(element, this);
  }

}

ModalManager.prototype.canDrag = function(event) {

  /*
   * ModalManager.canDrag
   * Header buttons stay ordinary clicks; the rest of the header drags
   */

  return event.target.tagName !== "BUTTON";

}

ModalManager.prototype.startDrag = function(handle) {

  /*
   * ModalManager.startDrag
   * Picks up the modal whose header is being dragged
   */

  return handle.parentElement;

}

ModalManager.prototype.moveDrag = function(modalElement, event, below) {

  /*
   * ModalManager.moveDrag
   * Positions the modal under the pointer, clamped to the game screen
   */

  let rect = gameClient.renderer.screen.canvas.getBoundingClientRect();
  let header = modalElement.querySelector(".modal-header");

  // Center the modal on the pointer horizontally and on the header vertically
  let left = event.clientX - rect.left - 0.5 * modalElement.offsetWidth;
  let top = event.clientY - rect.top - 0.5 * header.offsetHeight;

  // Clamp to the game window
  left = left.clamp(0, rect.width - modalElement.offsetWidth);
  top = top.clamp(0, rect.height - modalElement.offsetHeight);

  modalElement.style.left = `${left}px`;
  modalElement.style.top = `${top}px`;

}

ModalManager.prototype.endDrag = function(modalElement) {

  /*
   * ModalManager.endDrag
   * A free-moved modal keeps its position; nothing to restore
   */

}

ModalManager.prototype.closeCurrentModal = function(value = null) {

  /*
   * ModalManager.closeCurrentModal
   * Closes the currently opened modal and settles the pending open() promise with the given value
   */

  if(!this.isOpened()) {
    return;
  }

  // Hide the current modal
  this.openedModal.element.style.display = "none";
  this.openedModal.handleClose();
  this.openedModal = null;

  // Remove focus from any focused element and return it to the gamescreen
  if(document.activeElement) {
    document.activeElement.blur();
  }

  // Settle the promise returned by open()
  if(this.__resolve !== null) {
    this.__resolve(value);
    this.__resolve = null;
  }

}

ModalManager.prototype.render = function() {

  /*
   * ModalManager.render
   * Delegates call to the modal window to render
   */

  // Nothing is opened
  if(!this.isOpened()) {
    return;
  }

  this.openedModal.handleRender();

}

ModalManager.prototype.getModal = function(id) {

  /*
   * ModalManager.getModal
   * Returns the window with the passed identifier
   */

  // The requested modal does not exist
  if(!this.modals.has(id)) {
    return null;
  }

  return this.modals.get(id);

}

ModalManager.prototype.isOpened = function() {

  /*
   * ModalManager.isOpened
   * Returns true if any of the modals is active
   */

  return this.openedModal !== null;

}

ModalManager.prototype.toggle = function(id, options) {

  /*
   * ModalManager.toggle
   * Opens the requested modal, or closes it when it is already the one on screen
   */

  if(this.isOpened() && this.openedModal === this.getModal(id)) {
    return this.closeCurrentModal();
  }

  return this.open(id, options);

}

ModalManager.prototype.open = function(id, options) {

  /*
   * ModalManager.open
   * Opens modal with the requested identifier and passes options
   */

  let modal = this.getModal(id);

  if(modal === null) {
    return Promise.resolve(null);
  }

  // Already opened: close (and resolve null for) the previous modal
  if(this.isOpened()) {
    this.closeCurrentModal();
  }

  // Set current
  this.openedModal = modal;
  this.openedModal.handleOpen(options);
  this.openedModal.show();

  // Set resolve for later
  return new Promise(resolve => this.__resolve = resolve);

}

export { ModalManager };
