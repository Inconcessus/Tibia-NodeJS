import { Modal } from "./modal.js";
import { Hotkeys } from "../hotkeys.js";
import { Item } from "../../entities/item.js";

const HotkeyModal = function(id) {

  /*
   * Class HotkeyModal
   * Wrapper for the modal where chat messages are assigned to the function keys and assigned items are shown or replaced
   */

  // Inherit from modal
  Modal.call(this, id);

  this.selectElement = this.getElement("#hotkey-select");
  this.inputElement = this.getElement("#hotkey-input");

  // One option for each function key of each set, laid out one set after another
  this.options = new Array();

  for(let set = 0; set < Hotkeys.prototype.NUMBER_OF_SETS; set++) {

    // A blank line separates the control set from the shift set
    if(set === 2) {
      this.selectElement.appendChild(this.createSeparator());
    }

    for(let index = 1; index <= Hotkeys.prototype.NUMBER_OF_KEYS; index++) {
      let option = this.createOption(set, index);
      this.selectElement.appendChild(option);
      this.options.push(option);
    }

  }

  // Selecting a key shows its message in the input: assign applies the current input at once
  this.selectElement.addEventListener("change", this.handleSelect.bind(this));
  this.getElement("#hotkey-save").addEventListener("click", this.handleSave.bind(this));

}

HotkeyModal.prototype = Object.create(Modal.prototype);
HotkeyModal.prototype.constructor = HotkeyModal;

HotkeyModal.prototype.createOption = function(set, index) {

  /*
   * HotkeyModal.createOption
   * Returns the option that edits a function key (1 - 12) within a set (0 - 2)
   */

  let option = document.createElement("option");
  option.dataset.set = set;
  option.dataset.index = index;

  return option;

}

HotkeyModal.prototype.createSeparator = function() {

  /*
   * HotkeyModal.createSeparator
   * Returns an empty option that cannot be selected, shown as a blank line between sets
   */

  let separator = document.createElement("option");
  separator.disabled = true;

  return separator;

}

HotkeyModal.prototype.locate = function(option) {

  /*
   * HotkeyModal.locate
   * Resolves an option element to the set (0 - 2) and function key (1 - 12) it edits
   */

  return { "set": Number(option.dataset.set), "index": Number(option.dataset.index) };

}

HotkeyModal.prototype.describeItem = function(binding) {

  /*
   * HotkeyModal.describeItem
   * Returns how an assigned item is used when its function key is pressed
   */

  if(new Item(binding.id).isMultiUse()) {
    return "Use object with crosshairs";
  }

  return "Use object";

}

HotkeyModal.prototype.handleOpen = function() {

  /*
   * HotkeyModal.handleOpen
   * Populates the modal with the currently configured hotkeys
   */

  for(let option of this.options) {
    this.updateOption(option);
  }

  // Begin with the first function key selected
  this.selectElement.selectedIndex = 0;
  this.handleSelect();

}

HotkeyModal.prototype.updateOption = function(option) {

  /*
   * HotkeyModal.updateOption
   * Shows the assigned message or item behind the function key in the select element
   */

  let { set, index } = this.locate(option);
  let message = gameClient.interface.hotkeys.getMessage(set, index);
  let binding = gameClient.interface.hotkeys.getItem(set, index);
  let label = gameClient.interface.hotkeys.getLabel(set, index);

  if(binding !== null) {
    option.text = `${label}: ${this.describeItem(binding)}`;
  } else if(message !== null) {
    option.text = `${label}: ${message}`;
  } else {
    option.text = label;
  }

}

HotkeyModal.prototype.getSelectedOption = function() {

  /*
   * HotkeyModal.getSelectedOption
   * Returns the option of the selected function key, or null when none is selected
   */

  if(this.selectElement.selectedIndex === -1) {
    return null;
  }

  return this.selectElement.options[this.selectElement.selectedIndex];

}

HotkeyModal.prototype.handleSelect = function() {

  /*
   * HotkeyModal.handleSelect
   * Shows the message of the selected function key in the input element, or its item as the placeholder
   */

  let { set, index } = this.locate(this.getSelectedOption());
  let message = gameClient.interface.hotkeys.getMessage(set, index);
  let binding = gameClient.interface.hotkeys.getItem(set, index);

  if(message === null) {
    this.inputElement.value = "";
  } else {
    this.inputElement.value = message;
  }

  if(binding !== null) {
    this.inputElement.placeholder = this.describeItem(binding);
  } else {
    this.inputElement.placeholder = "Unassigned";
  }

}

HotkeyModal.prototype.handleSave = function() {

  /*
   * HotkeyModal.handleSave
   * Assigns the input to the selected function key, replacing an item: an empty input unassigns it
   */

  let option = this.getSelectedOption();

  if(option === null) {
    return;
  }

  let { set, index } = this.locate(option);

  gameClient.interface.hotkeys.setMessage(set, index, this.inputElement.value);
  gameClient.interface.hotkeys.save();
  gameClient.interface.hotkeyBar.render();

  this.updateOption(option);
  this.handleSelect();

}

export { HotkeyModal };
