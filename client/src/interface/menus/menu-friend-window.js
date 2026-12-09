import { Menu } from "./menu.js";
import { FriendRemovePacket, FriendAddPacket } from "../../network/protocol.js";

const FriendWindowMenu = function(id) {

  /*
   * Class FriendWindowMenu
   * Wrapper for the menu that displays on the main game screen
   */

  // Inherits from menu
  Menu.call(this, id);

}

FriendWindowMenu.prototype = Object.create(Menu.prototype);
FriendWindowMenu.prototype.constructor = FriendWindowMenu;

FriendWindowMenu.prototype.click = function(event) {

  /*
   * FriendWindowMenu.click
   * Callback fired specially for the FriendWindowMenu after a button is clicked
   */

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "add": return this.openInputModal();
    case "sort": return this.setSortBy(event.target);
    case "hide-offline": return this.setHideOffline(event.target);
  }

}

FriendWindowMenu.prototype.setSortBy = function(target) {

  /*
   * FriendWindowMenu.setSortBy
   * Sets the sort by callbakc function
   */

  // Depending on current state
  if(gameClient.player.friendlist.isSortedByName()) {
    target.textContent = "Sort Reversed";
    gameClient.player.friendlist.setSortByNameReversed();
  } else {
    target.textContent = "Sort Normal";
    gameClient.player.friendlist.setSortByName();
  }

}

FriendWindowMenu.prototype.setHideOffline = function(target) {

  /*
   * FriendWindowMenu.setHideOffline
   * Function to hide offline players in the friendlist
   */

  // Modify the DOM appropriately
  if(gameClient.player.friendlist.isShowOffline()) {
    target.textContent = "Show Offline";
  } else {
    target.textContent = "Hide Offline";
  }

  // Set the friendlist state
  gameClient.player.friendlist.toggleShowOffline();

}

FriendWindowMenu.prototype.openInputModal = async function() {

  /*
   * FriendWindowMenu.openInputModal
   * Triggers another modal to input
   */

  // Resolves with the entered name (or null when cancelled)
  let name = await gameClient.interface.modalManager.open("enter-name-modal");

  if(name) {
    this.addFriend(name);
  }

}

FriendWindowMenu.prototype.addFriend = function(friend) {

  /*
   * FriendWindowMenu.addFriend
   * Adds a friend to the friendlist after sanitizing the entered name
   */

  let sanitized = this.sanitizeFriend(friend);

  if(sanitized === null) {
    return;
  }

  if(gameClient.player.friendlist.has(sanitized)) {
    return gameClient.interface.setCancelMessage("This player is already in your friend list.");
  }

  gameClient.send(new FriendAddPacket(sanitized));

}

FriendWindowMenu.prototype.sanitizeFriend = function(friend) {

  /*
   * FriendWindowMenu.sanitizeFriend
   * Sanitizes the text input by trimming
   */

  if(friend === null) {
    return null;
  }

  friend = friend.trim();

  if(friend === "") {
    return null;
  }

  if(/\d/.test(friend)) {
    return null;
  }

  return friend;

}

FriendWindowMenu.prototype.removeFriend = function(friend) {

  /*
   * FriendWindowMenu.removeFriend
   * Removes a friend from the friendlist after sanitizing the entered name
   */

  let sanitized = this.sanitizeFriend(friend);

  // No input was given
  if(sanitized === null) {
    return;
  }

  if(!gameClient.player.friendlist.has(sanitized)) {
    return;
  }


  gameClient.send(new FriendRemovePacket(sanitized));

}

export { FriendWindowMenu };
