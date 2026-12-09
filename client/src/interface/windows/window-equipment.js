import { InteractiveWindow } from "./window.js";

const EquipmentWindow = function(element) {

  /*
   * Class EquipmentWindow
   * Wrapper for the interactive equipment window
   */

  // Inherit from interactive windows
  InteractiveWindow.call(this, element);

  // Listeners to the buttons that sit between the equipment slots
  this.initEventListeners();

}

// Set the prototype and constructor
EquipmentWindow.prototype = Object.create(InteractiveWindow.prototype);
EquipmentWindow.prototype.constructor = EquipmentWindow;

EquipmentWindow.prototype.initEventListeners = function() {

  /*
   * EquipmentWindow.initEventListeners
   * Attaches the listeners to the buttons beneath the slots
   */

  this.element.querySelector("#keyring-button").addEventListener("click", this.handleKeyring);
  this.element.querySelector("#trade-button").addEventListener("click", this.handleTrade);

}

EquipmentWindow.prototype.handleKeyring = function() {

  /*
   * EquipmentWindow.handleKeyring
   * Asks the gameserver to open or close the keyring of the player
   */

  gameClient.interface.toggleKeyring();

}

EquipmentWindow.prototype.handleTrade = function() {

  /*
   * EquipmentWindow.handleTrade
   * Opens the box that shows what is being offered in a trade, or closes it when it is already open
   */

  gameClient.interface.modalManager.toggle("trade-box-modal");

}

export { EquipmentWindow };
