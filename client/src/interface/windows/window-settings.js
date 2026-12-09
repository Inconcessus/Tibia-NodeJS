import { InteractiveWindow } from "./window.js";

const SettingsWindow = function(element) {

  /*
   * Class SettingsWindow
   * Wrapper for the interactive sttings window
   */

  // Inherit from interactive windows
  InteractiveWindow.call(this, element);

  // Listener to the settings window buttons
  this.initEventListeners();

}

// Set the prototype and constructor
SettingsWindow.prototype = Object.create(InteractiveWindow.prototype);
SettingsWindow.prototype.constructor = SettingsWindow;

SettingsWindow.prototype.initEventListeners = function() {

  /*
   * SettingsWindow.initEventListeners
   * Attaches a listener to the button parent element
   */

  this.element.querySelector(".settings-buttons").addEventListener("click", this.handleClick.bind(this));

}

SettingsWindow.prototype.handleClick = function(event) {

  /*
   * SettingsWindow.handleClick
   * Callback fired when an element in the parent is clicked
   */

  let action = event.target.getAttribute("action");

  if(action === null) {
    return;
  }

  // Map to the appropriate action
  switch(action) {
    case "skill-window": return gameClient.interface.windowManager.toggle("skill-window");
    case "friend-window": return gameClient.interface.windowManager.toggle("friend-window");
    case "battle-window": return gameClient.interface.windowManager.toggle("battle-window");
    case "request-logout": return gameClient.interface.sendLogout();
    case "outfit-modal": return this.openOutfitModal();
    case "settings-modal": return gameClient.interface.modalManager.open("settings-modal");
    case "hotkey-modal": return gameClient.interface.modalManager.open("hotkey-modal");
    case "ignore-modal": return gameClient.interface.modalManager.open("ignore-modal");
    case "toggle-chat": return gameClient.interface.toggleChat();
  }

}

SettingsWindow.prototype.openOutfitModal = function() {

  /*
   * SettingsWindow.openOutfitModal
   * Opens the outfit modal unless the player is under a creature illusion or item disguise
   */

  if(gameClient.player.hasCondition(CONST.CONDITION.ILLUSION)) {
    return gameClient.interface.setCancelMessage("You cannot change your outfit while under an illusion.");
  }

  return gameClient.interface.modalManager.open("outfit-modal");

}

export { SettingsWindow };
