const HeapEvent = function(time, callback) {

  /*
   * Class HeapEvent
   * Container for events that fire a callback at a given server frame
   */

  this.cancelled = false;

  // The function to execute
  this.callback = callback;
  this.duration = time;

  // At what time the event is scheduled: add current time
  this.time = gameClient.gameLoop.getInternalTime() + time;

}

HeapEvent.prototype.isCancelled = function() {

  /*
   * HeapEvent.isCancelled
   * Returns true if the event was cancelled
   */

  return this.cancelled;

}

HeapEvent.prototype.getScore = function() {

  /*
   * HeapEvent.getScore
   * Returns the score of the event (time to execute in ms)
   */

  return this.time;

}

HeapEvent.prototype.cancel = function() {

  /*
   * HeapEvent.cancel
   * Cancels a scheduled event so the callback will not fire
   */

  this.cancelled = true;

}

HeapEvent.prototype.remainingFraction = function() {

  /*
   * HeapEvent.remainingFraction
   * Returns the number of frames remaining before the event is scheduled
   */

  return (this.getScore() - gameClient.gameLoop.getInternalTime()) / this.duration;

}

export { HeapEvent };
