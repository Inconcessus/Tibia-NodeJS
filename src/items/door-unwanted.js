import CONST from "#const/constants.json" with { "type": "json" };
import { Door } from "./door.js";

const UnwantedDoor = function(id) {

  /*
   * Class UnwantedDoor
   * Wrapper for doors that can be opened or closed
   */

  // Inherits from item
  Door.call(this, id);

}

UnwantedDoor.prototype = Object.create(Door.prototype);
UnwantedDoor.prototype.constructor = UnwantedDoor;

UnwantedDoor.prototype.handleUse = function(player) {

  /*
   * UnwantedDoor.handleUse
   * Opens an intruder door based on an evaluation function (see data/<version>/doors)
   */

  if(this.isOpened()) {
    return;
  }

  // Read action from the database based on action identifier
  let doorAction = gameServer.database.getDoor(this.getUniqueId());

  if(doorAction === null) {
    return player.sendServerMessage("The door is sealed against unwanted intruders.", CONST.COLOR.LIGHTGREEN);
  }

  // Attempt to execute the evaluation
  if(!doorAction.use.call(this, player)) {
    return player.sendServerMessage("The door is sealed against unwanted intruders.", CONST.COLOR.LIGHTGREEN);
  }

  this.drawPlayerIn(player);

}

export { UnwantedDoor };
