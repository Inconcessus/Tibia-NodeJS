import { Menu } from "./menu.js";
import { PrivateChannel } from "../../chat/channel-private.js";

const MessageMenu = function(id) {

  /*
   * Class MessageMenu
   * Opens menu to open a chat channel with another character
   */

  // Inherits from menu
  Menu.call(this, id);

}

MessageMenu.prototype = Object.create(Menu.prototype);
MessageMenu.prototype.constructor = MessageMenu;

MessageMenu.prototype.click = function(event) {

  /*
   * MessageMenu.click
   * Callback fired specially for the ScreenMenu after a button is clicked
   */

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "whisper": return this.whisper(this.downEvent.target);
  }

}

MessageMenu.prototype.whisper = function(target) {

  /*
   * MessageMenu.whisper
   * Opens a private channel with the character the message belongs to
   */

  let name = target.getAttribute("data-name");

  if(name === null) {
    return;
  }

  gameClient.interface.channelManager.addChannel(new PrivateChannel(name));

}

export { MessageMenu };
