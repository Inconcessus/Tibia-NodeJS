import CONFIG from "#config" with { "type": "json" };
const Event = function(callback, tick) {

  /*
   * Class Event
   * Container for events that fire a callback at a given frame
   */

  // The callback to be executed when the event fires
  this.callback = callback;
  this.scheduledTick = tick;

  // State parameters of the event
  this.cancelled = false;

}

Event.prototype.isCancelled = function() {

  /*
   * Event.isCancelled
   * Returns true if the event was cancelled
   */

  return this.cancelled;

}

Event.prototype.remove = function() {

  /*
   * Event.remove
   * Completely removes an event from the queue (cancelling is preferred)
   */

  gameServer.world.eventQueue.remove(this);

}

Event.prototype.getScore = function() {

  /*
   * Event.getScore
   * Returns the score of the event for scheduling
   */

  return this.scheduledTick;

}

Event.prototype.cancel = function() {

  /*
   * Event.cancel
   * Cancels a scheduled event so that it is no longer executed
   */

  // Set to cancelled
  this.cancelled = true;

  // Overwrite the callback to clear up any references to creatures
  delete this.callback;

}

Event.prototype.getRemainingFrames = function() {

  /*
   * Event.getRemainingFrames
   * Returns the number of frames remaining before the event is scheduled
   */

  return this.getScore() - gameServer.gameLoop.getCurrentTick();

}

Event.prototype.getRemainingDuration = function() {

  /*
   * Event.getRemainingDuration
   * Returns the remaining duration in miliseconds
   */

  return CONFIG.SERVER.MS_TICK_INTERVAL * this.getRemainingFrames();

}

export { Event };
