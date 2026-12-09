import { Menu } from "./menu.js";

const BattleMenu = function(id) {

  /*
   * Class BattleMenu
   * Wrapper for the context menu opened on a creature entry in the battle window
   */

  // Inherits from menu
  Menu.call(this, id);

}

BattleMenu.prototype = Object.create(Menu.prototype);
BattleMenu.prototype.constructor = BattleMenu;

BattleMenu.prototype.getCreature = function() {

  /*
   * BattleMenu.getCreature
   * Resolves the creature the context menu was opened on from its battle entry
   */

  let entry = this.downEvent.target.closest(".battle-entry");

  if(entry === null) {
    return null;
  }

  return gameClient.world.getCreature(Number(entry.getAttribute("data-id")));

}

BattleMenu.prototype.click = function(event) {

  /*
   * BattleMenu.click
   * Callback fired after a button in the battle menu is clicked
   */

  let creature = this.getCreature();

  if(creature === null) {
    return;
  }

  // Take action depending on the button
  switch(event.target.getAttribute("action")) {
    case "attack": return gameClient.player.targetMonster(new Set([creature]));
    case "follow": return gameClient.player.followCreature(new Set([creature]));
  }

}

export { BattleMenu };
