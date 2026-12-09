import CONFIG from "#config" with { "type": "json" };
import { EventEmitter } from "./event-emitter.js";

const GenericLock = function() {

  /*
   * Class GenericLock
   * Smart wrapper for a lock that can be locked and will be unlocked in the future
   */

  // Inherits from emitter
  EventEmitter.call(this);

  // State of the lock
  this.lockEvent = null;
  this.extendedLockFrame = 0;

}

// Set the prototype and constructor
GenericLock.prototype = Object.create(EventEmitter.prototype);
GenericLock.prototype.constructor = GenericLock;

GenericLock.prototype.getRemainingFrames = function() {

  /*
   * GenericLock.getRemainingFrames
   * Returns the total amount of remainig frames (including extension)
   */

  if(!this.isLocked()) {
    return 0;
  }

  // Current plus future
  return this.lockEvent.getRemainingFrames() + this.extendedLockFrame;

}

GenericLock.prototype.isLocked = function() {

  /*
   * GenericLock.isLocked
   * Return true if the player is currently engaged in combat
   */

  return this.lockEvent !== null;

}

GenericLock.prototype.cleanup = function() {

  /*
   * GenericLock.cleanup
   * Cleans up the generic lock by canceling the event and dropping all bound player references
   */

  this.cancel();

}

GenericLock.prototype.cancel = function() {

  /*
   * GenericLock.cancel
   * Cancels the lock event without firing the unlock callback
   */

  if(!this.isLocked()) {
    return;
  }

  // Cancel the schedule unlocking event
  this.lockEvent.cancel();
  this.lockEvent = null;
  this.extendedLockFrame = 0;

}

GenericLock.prototype.lockMilliseconds = function(miliseconds) {

  /*
   * GenericLock.lockMilliseconds
   * Locks for a number of milliseconds rounded to the nearest number of frames
   */

  // Locking works in frames
  this.lock(Math.round(miliseconds / CONFIG.SERVER.MS_TICK_INTERVAL));

}

GenericLock.prototype.lockSeconds = function(seconds) {

  /*
   * GenericLock.lockSeconds
   * Locks the generic lock for a number of seconds
   */

  return this.lockMilliseconds(1E3 * seconds);

}

GenericLock.prototype.lock = function(amount) {

  /*
   * GenericLock.lock
   * Call the lock function to either schedule an unlock or extend it
   */

  // If the lock is locked again after being locked we have to extend it
  if(this.isLocked()) {
    return this.extendLock(amount);
  }

  // Reset the lock extension
  this.extendedLockFrame = 0;

  // Schedule the new unlock event
  this.lockEvent = gameServer.world.eventQueue.addEvent(this.unlock.bind(this), amount);

  // Callback emitter
  this.emit("lock");

}

GenericLock.prototype.extendLock = function(amount) {

  /*
   * GenericLock.extendLock
   * Extends the lock with until a number of frames
   */

  // Determine how long it needs to be extended for and save the state
  this.extendedLockFrame = Math.max(0, amount - this.lockEvent.getRemainingFrames());

}

GenericLock.prototype.getExtendedLockFrame = function() {

  /*
   * GenericLock.getExtendedLockFrame
   * Returns the extended lock frame
   */

  return this.extendedLockFrame;

}

GenericLock.prototype.unlock = function() {

  /*
   * GenericLock.unlock
   * Callback executed when the player has left combat
   */

  this.lockEvent = null;

  // The lock was extended and we have to reschedule the lock again
  if(this.extendedLockFrame > 0) {
    return this.lock(this.getExtendedLockFrame());
  }

  this.extendedLockFrame = 0;

  // Callback emitter
  this.emit("unlock");

}

export { GenericLock };
