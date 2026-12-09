import { Menu } from "./menu.js";
import { Tile } from "../../world/tile.js";
import { TradePacket, ItemRotatePacket } from "../../network/protocol.js";
import { PropBitFlag } from "../../core/bitflag.js";

const ActionMenu = function(id) {

  /*
   * Class ActionMenu
   * Wrapper for the menu that displays on the main game screen
   */

  // Inherits from menu
  Menu.call(this, id);

}

ActionMenu.prototype = Object.create(Menu.prototype);
ActionMenu.prototype.constructor = ActionMenu;

ActionMenu.prototype.openCallback = function(event) {

  /*
   * ActionMenu.openCallback
   * Callback fired when the action menu is opened
   */

  let object = gameClient.interaction.getSelectedObject(this.downEvent);

  if(object === null) {
    return this.close();
  }

  // If focusing on a tile that may have creatures
  if(object.which instanceof Tile) {
    this.setActionVisible("attack", object.which.hasCreatures())
    this.setActionVisible("follow", object.which.hasCreatures())
    this.setActionVisible("trade", object.which.hasPlayer());
  } else {
    this.setActionVisible("attack", false);
    this.setActionVisible("follow", false);
    this.setActionVisible("trade", false);
  }

  // Check for available items
  let item = object.which.peekIndex(object.index);

  this.setActionVisible("rotate", item !== null && item.isRotateable());

  // Use reaches only the player's floor, so name the item found there
  let useObject = gameClient.interaction.getUseObject(object);

  this.setUseText(this.getUseText(useObject.which.peekIndex(useObject.index)));

}

ActionMenu.prototype.getUseText = function(item) {

  /*
   * ActionMenu.getUseText
   * Returns the label of the use action for the item that would be used
   */

  if(item === null) {
    return "Use";
  }

  if(item.hasFlag(PropBitFlag.prototype.flags.DatFlagContainer)) {
    return "Open";
  }

  if(item.isWriteable()) {
    return "Read";
  }

  if(item.isMultiUse()) {
    return "Use With";
  }

  return "Use";

}

ActionMenu.prototype.setActionVisible = function(action, bool) {

  /*
   * ActionMenu.setActionVisible
   * Sets the given action to visible in the menu making it an option
   */

  this.element.querySelector(`button[action=${action}]`).style.display = bool ? "block" : "none";

}

ActionMenu.prototype.setUseText = function(text) {

  /*
   * ActionMenu.setUseText
   * Updates the text othe action use button to { text }
   */

  this.element.querySelector("button[action=use]").textContent = text;

}

ActionMenu.prototype.click = function(event) {

  /*
   * ActionMenu.click
   * Callback fired specially for the ActionMenu after a button is clicked
   */

  let object = gameClient.interaction.getSelectedObject(this.downEvent);

  if(object === null) {
    return;
  }

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "look": return gameClient.interaction.look(object);
    case "rotate": return gameClient.send(new ItemRotatePacket(object));
    case "use": return gameClient.interaction.useItem(gameClient.interaction.getUseObject(object));
    case "attack": return gameClient.player.targetMonster(object.which.getCreatures());
    case "follow": return gameClient.player.followCreature(object.which.getCreatures());
    case "trade": return gameClient.send(new TradePacket(object));
  }

}

export { ActionMenu };
