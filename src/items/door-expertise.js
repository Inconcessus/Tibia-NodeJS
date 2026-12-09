import CONST from "#const/constants.json" with { "type": "json" };
import { Door } from "./door.js";

const ExpertiseDoor = function(id) {

  /*
   * Class ExpertiseDoor
   * Wrapper for doors that can be opened or closed
   */

  // Inherits from item
  Door.call(this, id);

}

ExpertiseDoor.prototype = Object.create(Door.prototype);
ExpertiseDoor.prototype.constructor = ExpertiseDoor;

ExpertiseDoor.prototype.getLookText = function(adjacent, los) {

  /*
   * ExpertiseDoor.getLookText
   * Returns look text when viewing an expertise door
   */

  let name = this.getName();
  let article = this.getArticle();
  let level = this.getExpertiseLevel();

  if(!adjacent) {
    return `You see ${article} ${name}.`;
  } else {
    return `You see ${article} ${name} for level ${level}.`;
  }

}

ExpertiseDoor.prototype.getExpertiseLevel = function() {

  /*
   * ExpertiseDoor.getExpertiseLevel
   * Returns the expertise level of the door
   */

  let actionId = this.getActionId();

  if(actionId === null) {
    return 0;
  }

  // Compare to action id + 1000
  return actionId - 1000;

}

ExpertiseDoor.prototype.handleUse = function(player) {

  /*
   * ExpertiseDoor.handleUse
   * Opens a door of expertise based on level
   */

  if(this.isOpened()) {
    return;
  }

  let level = this.getExpertiseLevel();

  // No action id: no pass
  if(level === null) {
    return player.sendServerMessage("Only the worthy may pass!", CONST.COLOR.LIGHTGREEN);
  }

  if(level > player.getLevel()) {
    return player.sendServerMessage("Only the worthy may pass!", CONST.COLOR.LIGHTGREEN);
  }

  // Pull in
  this.drawPlayerIn(player);

}

export { ExpertiseDoor };
