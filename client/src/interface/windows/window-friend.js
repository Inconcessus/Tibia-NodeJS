import { InteractiveWindow } from "./window.js";
import { PrivateChannel } from "../../chat/channel-private.js";

const FriendWindow = function(element) {

  /*
   * Class FriendWindow
   * Makes an element with the window class interactive
   */

  // Inherit from interactive windows
  InteractiveWindow.call(this, element);

}

// Set the prototype and constructor
FriendWindow.prototype = Object.create(InteractiveWindow.prototype);
FriendWindow.prototype.constructor = FriendWindow;

FriendWindow.prototype.generateContent = function(content) {

  /*
   * FriendWindow.generateContent
   * Generates the content to be placed in the friend list window
   */

  // Set the DOM content
  this.setContent(content.map(this.createFriendlistEntry));

}

FriendWindow.prototype.createFriendlistEntry = function(entry) {

  /*
   * FriendWindow.createFriendlistEntry
   * Creates a single DOM element for the friend entry
   */

  let div = document.createElement("span");
  let color = entry.onlineStatus ? CONST.COLOR.WHITE : CONST.COLOR.LIGHTGREY;

  div.className = "friend-entry";
  div.setAttribute("data-name", entry.name);
  div.style.color = gameClient.interface.webcolors.getColor(color);
  div.textContent = entry.name;

  // Double clicking opens a private window
  div.addEventListener("dblclick", function() {
    gameClient.interface.channelManager.addChannel(new PrivateChannel(entry.name));
  });

  return div;

}

export { FriendWindow };
