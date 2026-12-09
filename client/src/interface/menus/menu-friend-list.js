import { Menu } from "./menu.js";
import { FriendRemovePacket } from "../../network/protocol.js";
import { PrivateChannel } from "../../chat/channel-private.js";

const FriendListMenu = function(id) {

  /*
   * Class FriendListMenu
   * Wrapper for the menu that displays on the main game screen
   */

  // Inherits from menu
  Menu.call(this, id);

}

FriendListMenu.prototype = Object.create(Menu.prototype);
FriendListMenu.prototype.constructor = FriendListMenu;

FriendListMenu.prototype.removeFriend = function(target) {

  /*
   * FriendListMenu.removeFriend
   * Removes the friend that the context menu was opened on
   */

  // Get the name of the friend from the element
  let friend = target.getAttribute("data-name");

  gameClient.send(new FriendRemovePacket(friend));

}

FriendListMenu.prototype.click = function(event) {

  /*
   * FriendListMenu.click
   * Callback fired specially for the ScreenMenu after a button is clicked
   */

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "remove": return this.removeFriend(this.downEvent.target);
    case "message": return this.messageFriend(this.downEvent.target);
  }

}

FriendListMenu.prototype.messageFriend = function(target) {

  /*
   * FriendListMenu.messageFriend
   * Opens a private channel with the friend that the context menu was opened on
   */

  // Get the name of the friend from the element
  let friend = target.getAttribute("data-name");

  // Open the channel client-side
  gameClient.interface.channelManager.addChannel(new PrivateChannel(friend));

}

export { FriendListMenu };
