import { Modal } from "./modal.js";
import { ConsoleChannel } from "../../chat/channel-console.js";
import { PrivateChannel } from "../../chat/channel-private.js";

const ChatModal = function(element) {

  /*
   * Class ChatModal
   * Wrapper for the modal that can open chat windows
   */

  // Inherit from modal
  Modal.call(this, element);

  // Event listeners
  this.getElement("#open-private-channel-input").addEventListener("focus", this.handleFocus.bind(this));
  this.getElement("#channel-select").ondblclick = this.handleDoubleClick.bind(this);
  this.acceptLettersOnly("#open-private-channel-input");

}

ChatModal.prototype = Object.create(Modal.prototype);
ChatModal.prototype.constructor = ChatModal;

ChatModal.prototype.handleConfirm = function() {

  /*
   * ChatModal.handleConfirm
   * Callback fired when confirm action is pressed
   */

  // Get the selected default channel
  let channel = this.getElement("#channel-select");

  // When none are selected attempt to open a private window
  if(channel.selectedIndex === -1) {
    return this.handleOpenPrivateChannel();
  }

  let option = channel.options[channel.selectedIndex];
  let value = Number(option.value);

  // Create a new or join channel
  if(value === CONST.CHANNEL.CONSOLE) {
    gameClient.interface.channelManager.addChannel(new ConsoleChannel(value, option.text));
  } else {
    gameClient.interface.channelManager.requestJoinChannel(value);
  }

  // Close the modal
  return true;

}

ChatModal.prototype.handleDoubleClick = function() {

  /*
   * ChatModal.handleDoubleClick
   * Callback fired on a double click that simulates a click on the confirm button
   */

  // Simulate a confirm click
  this.handleButtonClick({"target": this.element.querySelector("button[action='confirm']")});

}

ChatModal.prototype.getSelectedDefaultChannel = function() {

  /*
   * ChatModal.getSelectedDefaultChannel
   * Returns the currently selected default channel
   */

  return this.getElement("#channel-select");

}

ChatModal.prototype.handleOpenPrivateChannel = function() {

  /*
   * ChatModal.handleOpenPrivateChannel
   * Handles opening of a private channel with another character
   */

  // Read the requested player name from the DOM
  let playerName = this.getElement("#open-private-channel-input").value.trim().capitalize();

  if(playerName === "") {
    return false;
  }

  // Add the private channel client side
  gameClient.interface.channelManager.addChannel(new PrivateChannel(playerName));

  // Close the modal
  return true;

}

ChatModal.prototype.handleFocus = function() {

  /*
   * ChatModal.handleFocus
   * Handles focus event by setting the selected channel to nothing
   */

  this.getElement("#channel-select").selectedIndex = -1;

}

export { ChatModal };
