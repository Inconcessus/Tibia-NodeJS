import { Item } from "./item.js";

const Door = function(id) {

  /*
   * Class Door
   * Wrapper for doors that can be opened or closed
   */

  // Inherits from item
  Item.call(this, id);

}

Door.prototype = Object.create(Item.prototype);
Door.prototype.constructor = Door;

Door.prototype.open = function() {

  /*
   * Door.open
   * Opens the door by incrementing the item identifier
   */

  // A permanently locked door never changes into its opened counterpart, regardless of caller
  if(this.isPermanentlyLocked()) {
    return null;
  }

  // Already opened
  if(this.isOpened()) {
    return;
  }

  // Change the identifier to the opened door
  return this.changeState(+1);

}

Door.prototype.close = function() {

  /*
   * Door.close
   * Closes the door by decrementing the item identifier
   */

  if(!this.isOpened()) {
    return;
  }

  // Change the identifier to the closed door
  return this.changeState(-1);

}

Door.prototype.drawPlayerIn = function(player) {

  /*
   * Door.drawPlayerIn
   * Moves player into the opened door
   */

  let refusal = this.getOperateRefusal(player);

  if(refusal !== null) {
    player.sendServerMessage(refusal);
    return false;
  }

  // The tile has to be read before the door opens
  let tile = this.getParent();

  // Open the door and get the reference to the new door
  let door = this.open();

  if(door === null || door === undefined) {
    return false;
  }

  // Move the player by walking: a walk that never committed leaves nobody to close the door behind
  if(!gameServer.world.creatureHandler.moveCreature(player, tile.getPosition())) {
    return false;
  }

  // After exiting door close it immediately
  tile.once("exit", door.close.bind(door));

}

Door.prototype.getOperateRefusal = function(player) {

  /*
   * Door.getOperateRefusal
   * Returns why the player may not operate the door at all, or null when they may. Every way of
   * working a door answers to this: a key opens one on the same terms as a hand does
   */

  if(this.isPermanentlyLocked()) {
    return "The door is locked.";
  }

  // The tile decides who may work its door: a house tile answers from its access lists
  if(!this.getParent().canOpenDoor(player)) {
    return "You do not have the right to use this door.";
  }

  return null;

}

Door.prototype.handleUse = function(player) {

  /*
   * Door.handleUse
   * Toggles the open/closed state of the door
   */

  let refusal = this.getOperateRefusal(player);

  if(refusal !== null) {
    return player.sendServerMessage(refusal);
  }

  // Is open: close it
  if(this.isOpened()) {
    return this.close();
  }

  // Door is locked: has key?
  if(this.isLocked()) {
    if(!player.equipment.hasKey(this.getActionId())) {
      return player.sendServerMessage("The door is locked.");
    } else {
      player.sendServerMessage(`You open the door with your key #${this.getActionId()} in your keyring.`);
    }
  }

  return this.open();

}

Door.prototype.isPermanentlyLocked = function() {

  /*
   * Door.isPermanentlyLocked
   * Returns true if the door is locked forever and can never be opened
   */

  return this.getAttribute("locked") === true || this.getActionId() === 100;

}

Door.prototype.isLocked = function() {

  /*
   * Door.isLocked
   * Returns true if the door is locked
   */

  return this.isPermanentlyLocked() || this.getActionId() !== null;

}

Door.prototype.isOpened = function() {

  /*
   * Door.isOpened
   * Returns true if the door is opened by checking whether it blocks projectiles
   */

  return !this.isBlockSolid();

}

Door.prototype.changeState = function(direction) {

  /*
   * Door.changeState
   * Replaces the door with its open/closed counterpart
   */

  // Opening through the lower-level state API must obey the same permanent lock as Door.open
  if(direction > 0 && this.isPermanentlyLocked()) {
    return null;
  }

  // Create the changed door
  let thing = gameServer.database.createThing(this.getId() + direction);

  // Must copy over the action identifier to the new door
  let actionId = this.getActionId();
  if(actionId !== null) {
    thing.setActionId(actionId);
  }

  let uniqueId = this.getUniqueId();
  if(uniqueId !== null) {
    thing.setUniqueId(uniqueId);
  }

  // Replace it
  return this.replace(thing);

}

export { Door };
