import { ActionMenu } from "./menu-screen.js";
import { ChatHeaderMenu } from "./menu-chat-header.js";
import { MessageMenu } from "./menu-message.js";
import { ChatBodyMenu } from "./menu-chat-body.js";
import { FriendListMenu } from "./menu-friend-list.js";
import { FriendWindowMenu } from "./menu-friend-window.js";
import { BattleMenu } from "./menu-battle.js";

const MenuManager = function() {

  /*
   * Class MenuManager
   * Container for the context menu that is opened by a right click
   */

  // Register the configured menus and classes
  this.menus = new Map();
  this.menus.set("screen-menu", new ActionMenu("screen-menu"));
  this.menus.set("chat-header-menu", new ChatHeaderMenu("chat-header-menu"));
  this.menus.set("chat-entry-menu", new MessageMenu("chat-entry-menu"));
  this.menus.set("chat-body-menu", new ChatBodyMenu("chat-body-menu"));
  this.menus.set("friend-list-menu", new FriendListMenu("friend-list-menu"));
  this.menus.set("friend-window-menu", new FriendWindowMenu("friend-window-menu"));
  this.menus.set("battle-menu", new BattleMenu("battle-menu"));

  // Reference the currently active open menu
  this.activeMenu = null;

}

MenuManager.prototype.getMenu = function(id) {

  /*
   * MenuManager.getMenu
   * Returns the menu if it exists otherwise return NULL
   */

  if(!this.menus.has(id)) {
    return null;
  }

  return this.menus.get(id);

}

MenuManager.prototype.getMenuIdForTarget = function(target) {

  /*
   * MenuManager.getMenuIdForTarget
   * Returns the context menu supported by a DOM target
   */

  if(target.id === "screen" || target.classList.contains("slot")) {
    return "screen-menu";
  }

  if(target.id === "chat-text-area") {
    return "chat-body-menu";
  }

  if(target.classList.contains("chat-message")) {
    return "chat-entry-menu";
  }

  if(target.parentNode !== null && target.parentNode.id === "friend-window") {
    return "friend-window-menu";
  }

  if(target.classList.contains("friend-entry")) {
    return "friend-list-menu";
  }

  if(target.classList.contains("chat-title")) {
    return "chat-header-menu";
  }

  // NPC entries carry no-target and stay inert, matching the left-click convention
  let battleEntry = target.closest(".battle-entry");

  if(battleEntry !== null && !battleEntry.classList.contains("no-target")) {
    return "battle-menu";
  }

  return null;

}

MenuManager.prototype.openForEvent = function(event) {

  /*
   * MenuManager.openForEvent
   * Opens the context menu associated with an input event target
   */

  let id = this.getMenuIdForTarget(event.target);

  if(id === null || gameClient.interface.modalManager.isOpened()) {
    return false;
  }

  this.close();
  this.open(id, event);

  return this.isOpened();

}

MenuManager.prototype.open = function(id, event) {

  /*
   * MenuManager.open
   * Opens a context menu by an identifier. The click event must be passed too!
   */

  // Already opened the menu
  if(this.isOpened()) {
    return;
  }

  let menuElement = this.getMenu(id);

  // Has a menu with this name been registered
  if(menuElement === null) {
    return;
  }

  // Set the currently active menu and open it
  this.activeMenu = menuElement;
  this.activeMenu.open(event);

}

MenuManager.prototype.isOpened = function() {

  /*
   * MenuManager.isOpened
   * Returns true if a context window is already opened
   */

  return this.activeMenu !== null;

}

MenuManager.prototype.close = function(event) {

  /*
   * MenuManager.close
   * Closes the currently active context menu
   */

  // No menu is opened: do nothing
  if(!this.isOpened()) {
    return;
  }

  // Close the active menu and cleanup
  this.activeMenu.close();
  this.activeMenu = null;
  this.defocus();

}

MenuManager.prototype.defocus = function() {

  /*
   * MenuManager.defocus
   * Removes focus from the opened menu and returns it to the main body
   */

  if(document.activeElement) {
    document.activeElement.blur();
  }

}

export { MenuManager };
