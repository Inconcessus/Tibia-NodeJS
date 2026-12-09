import { Modal } from "./modal.js";

const SettingsModal = function(element) {

  /*
   * Class SettingsModal
   * The game settings popup: display, graphics, and pointer tuning
   */

  // Inherit from modal
  Modal.call(this, element);

  this.fullscreenButton = this.getElement('[action="toggle-fullscreen"]');

  // The browser owns fullscreen state (Esc and F11 leave it), so mirror it live
  document.addEventListener("fullscreenchange", this.updateFullscreenButton.bind(this));
  document.addEventListener("webkitfullscreenchange", this.updateFullscreenButton.bind(this));

  this.updateFullscreenButton();

}

SettingsModal.prototype = Object.create(Modal.prototype);
SettingsModal.prototype.constructor = SettingsModal;

SettingsModal.prototype.handleButtonClick = function(event) {

  /*
   * SettingsModal.handleButtonClick
   * Switches tabs and toggles fullscreen from their buttons; the base modal handles confirm and cancel
   */

  switch(event.target.getAttribute("action")) {
    case "tab": return this.selectTab(event.target);
    case "toggle-fullscreen": return gameClient.interface.toggleFullScreen();
  }

  return Modal.prototype.handleButtonClick.call(this, event);

}

SettingsModal.prototype.selectTab = function(button) {

  /*
   * SettingsModal.selectTab
   * Reveals the panel whose name matches the clicked tab and marks that tab active
   */

  let name = button.getAttribute("data-tab");

  for(let tab of this.element.querySelectorAll(".modal-tab")) {
    tab.classList.toggle("active", tab === button);
  }

  for(let panel of this.element.querySelectorAll(".modal-tab-panel")) {
    panel.classList.toggle("active", panel.getAttribute("data-tab") === name);
  }

}

SettingsModal.prototype.updateFullscreenButton = function() {

  /*
   * SettingsModal.updateFullscreenButton
   * Reflects whether the browser currently displays the client fullscreen
   */

  let active = Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);

  this.fullscreenButton.textContent = active ? "Exit Fullscreen" : "Fullscreen";
  this.fullscreenButton.setAttribute("aria-pressed", String(active));

}

SettingsModal.prototype.handleConfirm = function() {

  /*
   * SettingsModal.handleConfirm
   * Persists the settings to local storage when Save is pressed
   */

  gameClient.interface.settings.save();

  // Closes the modal
  return true;

}

export { SettingsModal };
