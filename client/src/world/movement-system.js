import { Pathfinder } from "./pathfinder.js";
import { Position } from "../core/position.js";

const MovementSystem = function(creature, position) {

  /*
   * Class MovementSystem
   * Handler for the player and creature movement system
   */

  this.creature = creature;
  this.position = position;

  // Private state for the player
  this.movementEvent = null;
  this.movementBuffer = null;
  this.previousPosition = null;
  this.teleported = false;

  // Can only work again if the server has confirmed
  this.serverWalkConfirmation = true;

  // Client side pathfinder
  this.pathfinder = new Pathfinder();

}

MovementSystem.prototype.setPosition = function(position) {

  /*
   * MovementSystem.setPosition
   * Sets the current and updates the previous position
   */

  this.previousPosition = this.getPosition();
  this.position = position;

}

MovementSystem.prototype.setServerConfirmation = function(bool) {

  /*
   * MovementSystem.setServerConfirmation
   * Sets the server confirmation for client-side pre-walk
   */

  return this.serverWalkConfirmation = bool;

}

MovementSystem.prototype.isServerConfirmed = function() {

  /*
   * MovementSystem.isServerConfirmed
   * Returns true if the server confirmed the pre-walk
   */

  return this.serverWalkConfirmation;

}

MovementSystem.prototype.getPosition = function() {
  
  /*
   * MovementSystem.getPosition
   * Returns the position
   */

  return this.position;
  
}

MovementSystem.prototype.setTeleported = function(bool) {

  /*
   * MovementSystem.setTeleported
   * Sets whether the creature was teleported instead of walking
   */

  this.teleported = bool;

}

MovementSystem.prototype.unlockMovement = function() {

  /*
   * MovementSystem.unlockMovement
   * Callback fired when a movement lock is lifted
   */

  // Reset the movement event
  this.movementEvent = null;
  this.setTeleported(false);

  if(this.creature !== gameClient.player) {
    return;
  }

  // Continue autowalking or finish its pending action
  if(this.continuePathfinding()) {
    return;
  }

  // If the player has a movement buffered: enact and reset the buffer
  let buffer = this.getMovementBuffer();
  if(buffer !== null) {
    this.setMovementBuffer(null);
    gameClient.player.handleMoveDirection(buffer);
  }

}

MovementSystem.prototype.continuePathfinding = function() {

  /*
   * MovementSystem.continuePathfinding
   * Continues autowalking once both the client movement and server confirmation are complete
   */

  if(this.creature !== gameClient.player || this.isMoving() || !this.isServerConfirmed()) {
    return false;
  }

  // Still has a path to follow
  if(!this.pathfinder.isExhausted()) {
    this.pathfinder.handleAutowalk();
    return true;
  }

  return this.pathfinder.complete();

}

MovementSystem.prototype.isMoving = function() {

  /*
   * MovementSystem.isMoving
   * Returns true if the character is moving
   */

  return this.movementEvent !== null;

}

MovementSystem.prototype.setMovementEvent = function(event) {

  /*
   * MovementSystem.setMovementEvent
   * Overwrites the current movement event
   */

  if(this.movementEvent !== null) {
    this.movementEvent.cancel();
  }

  this.movementEvent = event;

}

MovementSystem.prototype.setMovementBuffer = function(buffer) {

  /*
   * MovementSystem.setMovementBuffer
   * Sets the movement buffer
   */

  this.movementBuffer = buffer;

}

MovementSystem.prototype.getMovementEvent = function() {

  /*
   * MovementSystem.getMovementEvent
   * Returns the scheduled movement event
   */

  return this.movementEvent;

}

MovementSystem.prototype.getMovementBuffer = function() {

  /*
   * MovementSystem.getMovementBuffer
   * Returns the movement buffer
   */

  return this.movementBuffer;

}

MovementSystem.prototype.getMovingFraction = function() {

  /*
   * MovementSystem.getMovingFraction
   * Returns the fraction of movement completed by the creature
   */

  // A teleport locks movement but has no step to interpolate
  if(!this.isWalking()) {
    return 0;
  }

  // Calculate the fraction of movement completion: negative?
  return this.movementEvent.remainingFraction();

}

MovementSystem.prototype.teleport = function(duration = 1) {

  /*
   * MovementSystem.teleport
   * Teleports a creature to its new position without walking to it
   */

  // Never enqueue a NaN-scored event: a local collision correction has no server-supplied duration.
  duration = Number.isFinite(duration) ? Math.max(1, duration) : 1;

  // Must set to teleported
  this.teleported = true;
  this.setServerConfirmation(true);
  this.pathfinder.setPathfindCache(null);

  // Face the destination: a teleport may span more than a tile and then gives no direction to face
  let direction = this.getMoveDirectionCardinal();

  if(direction !== null) {
    this.creature.setDirection(direction);
  }

  // Schedule an event
  this.setMovementEvent(gameClient.eventQueue.addEvent(duration, this.unlockMovement.bind(this)));

}

MovementSystem.prototype.moveTo = function(position, speed) {

  /*
   * MovementSystem.moveTo
   * Moves a creature to the given position
   */

  // Add the movement event
  this.setMovementEvent(gameClient.eventQueue.addEvent(speed, this.unlockMovement.bind(this)));

  // Get the movement direction
  this.setPosition(position);
  this.creature.setDirection(this.getMoveDirectionCardinal())

}

MovementSystem.prototype.getPreviousPosition = function() {

  /*
   * MovementSystem.getPreviousPosition
   * Returns the previous position the creature was on
   */

  return this.previousPosition;

}

MovementSystem.prototype.getMoveDirection = function() {

  /*
   * MovementSystem.getMoveDirection
   * Returns the direction a creature is moving in
   */

  if(this.teleported) {
    return null;
  }

  return this.previousPosition.getLookDirection(this.position);

}

MovementSystem.prototype.getMoveDirectionCardinal = function() {

  /*
   * MovementSystem.getMoveDirectionCardinal
   * Returns cardinal movement direction
   */

  let direction = this.previousPosition.getLookDirection(this.position);

  switch(direction) {
    case CONST.DIRECTION.NORTHWEST: return CONST.DIRECTION.NORTH;
    case CONST.DIRECTION.NORTHEAST: return CONST.DIRECTION.EAST;
    case CONST.DIRECTION.SOUTHEAST: return CONST.DIRECTION.SOUTH;
    case CONST.DIRECTION.SOUTHWEST: return CONST.DIRECTION.WEST;
    default: return direction;
  }

}

MovementSystem.prototype.isTeleported = function() {

  /*
   * MovementSystem.isTeleported
   * Returns true if the creature was teleported instead of walking
   */

  return this.teleported;

}

MovementSystem.prototype.isWalking = function() {

  /*
   * MovementSystem.isWalking
   * Returns true if the creature is taking a step that has to be animated
   */

  // A teleport locks movement like a step does but is never walked out
  return this.isMoving() && !this.isTeleported();

}

MovementSystem.prototype.getMoveOffset = function() {
  
  /*
   * MovementSystem.getMoveOffset
   * Returns the movement fraction offset in pixels
   */

  // The creature is not taking a step, there is no offset
  if(!this.isWalking()) {
    return Position.prototype.NULL;
  }

  // Get the fraction of how much of the movement event has been completed
  let fraction = this.getMovingFraction();
  
  if(fraction === 0) {
    return Position.prototype.NULL;
  }

  // The face direction is important here
  switch(this.getMoveDirection()) {
    case CONST.DIRECTION.WEST: return new Position(-fraction, 0, 0);
    case CONST.DIRECTION.NORTH: return new Position(0, -fraction, 0);
    case CONST.DIRECTION.EAST: return new Position(fraction, 0, 0);
    case CONST.DIRECTION.SOUTH: return new Position(0, fraction, 0);
    case CONST.DIRECTION.NORTHWEST: return new Position(-fraction, -fraction, 0);
    case CONST.DIRECTION.NORTHEAST: return new Position(fraction, -fraction, 0);
    case CONST.DIRECTION.SOUTHEAST: return new Position(fraction, fraction, 0);
    case CONST.DIRECTION.SOUTHWEST: return new Position(-fraction, fraction, 0);
    default: return Position.prototype.NULL;
  }

}

MovementSystem.prototype.getWalkingFrame = function(animationLength) {
  
  /*
   * MovementSystem.getWalkingFrame
   * Returns the walking frame of the creature depending on the movement event
   */

  // Calculate the appropriate frame
  return Math.round((1 - this.getMovingFraction()) * (animationLength - 1));

} 

MovementSystem.prototype.extendMovementBuffer = function(direction) {

  /*
   * MovementSystem.extendMovementBuffer
   * Queues the next direction to step the instant the current move completes
   */

  // This parameter defines the responsiveness of the buffer
  let leniency = 0.75;

  if(this.getMovingFraction() < leniency) {
    return this.setMovementBuffer(direction);
  }

}

export { MovementSystem };
