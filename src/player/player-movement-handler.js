import { GenericLock } from "../core/generic-lock.js";

const PlayerMovementHandler = function(player) {

  /*
   * Class PlayerMovementHandler
   * Handler for movement of the player
   */

  // Reference the parent
  this.player = player;

  // Create a generic lock for movement
  this.moveLock = new GenericLock();
  this.moveLock.on("unlock", this.unlockMovementAction.bind(this));

  // The buffer if more consecutive inputs are given by the client
  this.clientMoveBuffer = null;

}

PlayerMovementHandler.prototype.isMoving = function() {
 
  /*
   * PlayerMovementHandler.isMoving
   * Returns true if the creature is moving and does not have the move action available
   */
  
  return this.moveLock.isLocked();
  
} 

PlayerMovementHandler.prototype.cleanup = function() {

  /*
   * PlayerMovementHandler.cleanup
   * Cancels pending movement and drops buffered client input
   */

  this.moveLock.cleanup();
  this.setMoveBuffer(null);

}

PlayerMovementHandler.prototype.checkStepDown = function(position) {

  /*
   * PlayerMovementHandler.checkStepDown
   * Checks whether an elevation step down can be made
   */

  // Down must exist and have elevation and not be occupied
  let downDestination = gameServer.world.getTileFromWorldPosition(position.down());

  if(downDestination === null) {
    return false;
  }

  if(!downDestination.hasElevation()) {
    return false;
  }

  if(this.player.isTileOccupied(downDestination)) {
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(this.player, downDestination.getPosition());
  let stepDuration = this.player.getStepDuration(downDestination);
  this.moveLock.lock(stepDuration);

  return true;

}

PlayerMovementHandler.prototype.checkStepUp = function(position) {

  /*
   * PlayerMovementHandler.checkStepUp
   * Checks whether an elevation step up can be made
   */

  // Current position needs elevation
  let currentTile = gameServer.world.getTileFromWorldPosition(this.player.getPosition());

  if(!currentTile.hasElevation()) {
    return false;
  }

  // Tile above destination needs to exist and be free
  let destinationUp = gameServer.world.getTileFromWorldPosition(position.up());

  if(destinationUp === null) {
    return false;
  }

  if(this.player.isTileOccupied(destinationUp)) {
    return false;
  }

  // Tile above player must be null (otherwise bumps head)
  let abovePlayer = gameServer.world.getTileFromWorldPosition(this.player.getPosition().up());

  if(abovePlayer !== null) {
    return false;
  }

  gameServer.world.creatureHandler.teleportCreature(this.player, destinationUp.getPosition());
  let stepDuration = this.player.getStepDuration(destinationUp);
  this.moveLock.lock(stepDuration);

  return true;

}

PlayerMovementHandler.prototype.handleMovement = function(direction) {

  /*
   * PlayerMovementHandler.handleMovement
   * Handles a request from the player to move in a direction
   */

  if(direction === null) {
    return;
  }

  // Only allow four cardinals
  if(direction < 0 || direction > 7) {
    return;
  }

  // If the player has its move action locked: set the movement buffer
  if(this.isMoving()) {
    return this.setMoveBuffer(direction);
  }

  // Get the new position to move towards
  let position = this.player.getPosition().getPositionFromDirection(direction);
  let destination = gameServer.world.getTileFromWorldPosition(position);

  // No destination: check elevation down, else undo the client's predicted step off the edge
  if(destination === null) {
    if(!this.checkStepDown(position)) {
      this.snapBack();
    }
    return;
  }

  // Blocked: check elevation up, else undo the predicted step. The client cannot see a block it does
  // not know about (a house tile it may not access), so a rejected walk needs an explicit correction
  if(this.player.isTileOccupied(destination)) {
    if(!this.checkStepUp(position)) {
      this.snapBack();
    }
    return;
  }

  let stepDuration = this.player.getStepDuration(destination);

  if(!gameServer.world.creatureHandler.moveCreature(this.player, position)) {
    this.snapBack();
  }

  this.moveLock.lock(stepDuration);

}

PlayerMovementHandler.prototype.snapBack = function() {

  /*
   * PlayerMovementHandler.snapBack
   * Corrects a client that predicted a walk the server rejected by teleporting it to its real position
   */

  gameServer.world.creatureHandler.teleportCreature(this.player, this.player.getPosition());

}

PlayerMovementHandler.prototype.unlockMovementAction = function(action) {
  
  /*
   * PlayerMovementHandler.unlockMovementAction
   * Callback fired when a particular function is unlocked
   */
  
  // Movement buffer actions must have special handling
  if(this.clientMoveBuffer === null) {
    return;
  }
  
  this.handleMovement(this.clientMoveBuffer);

  // Clear the buffer
  this.setMoveBuffer(null);

}

PlayerMovementHandler.prototype.setMoveBuffer = function(direction) {

  /*
   * PlayerMovementHandler.setMoveBuffer
   * Updates the server-side movement buffer of the player
   */

  // Sets the server side move buffer
  this.clientMoveBuffer = direction;
  
}

export { PlayerMovementHandler };
