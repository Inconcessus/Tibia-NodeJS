import { Menu } from "./menu.js";

const ChatHeaderMenu = function(id) {

  /*
   * Class ChatHeaderMenu
   * Wrapper for the menu that displays on the main game screen
   */

  // Inherits from menu
  Menu.call(this, id);

}

ChatHeaderMenu.prototype = Object.create(Menu.prototype);
ChatHeaderMenu.prototype.constructor = ChatHeaderMenu;

ChatHeaderMenu.prototype.click = function(event) {

  /*
   * ChatHeaderMenu.click
   * Callback fired specially for the ScreenMenu after a button is clicked
   */

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "close": return gameClient.interface.channelManager.closeChannel(this.downEvent.target);
  }

}

export { ChatHeaderMenu };
