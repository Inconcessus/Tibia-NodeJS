import CONFIG from "#config" with { "type": "json" };

const RateLimiter = function(maxMessages, windowSeconds) {

  /*
   * Class RateLimiter
   * Sliding window that limits characters to a number of messages within a window
   */

  this.maxMessages = maxMessages;
  this.windowFrames = Math.round(1E3 * windowSeconds / CONFIG.SERVER.MS_TICK_INTERVAL);

  // Keyed by character id so that the state survives a relog
  this.recentMessages = new Map();

}

RateLimiter.prototype.getRecentMessages = function(characterId) {

  /*
   * RateLimiter.getRecentMessages
   * Returns the recent messages of a character: a new empty array (not registered in the map) when there are none
   */

  // Return an empty array if doesn't exist
  if(!this.recentMessages.has(characterId)) {
    return new Array();
  }

  return this.recentMessages.get(characterId);

}

RateLimiter.prototype.setRecentMessages = function(characterId, ticks) {

  /*
   * RateLimiter.setRecentMessages
   * Sets the recent messages of a character
   */

  this.recentMessages.set(characterId, ticks);

}

RateLimiter.prototype.clear = function(characterId) {

  /*
   * RateLimiter.clear
   * Clears the recorded messages of a character
   */

  this.recentMessages.delete(characterId);

}

RateLimiter.prototype.prune = function() {

  /*
   * RateLimiter.prune
   * Drops the entries of all characters whose most recent message fell outside of the window
   */

  let currentTick = gameServer.gameLoop.getCurrentTick();

  for(let [ characterId, ticks ] of this.recentMessages) {
    if(currentTick - ticks.last() >= this.windowFrames) {
      this.clear(characterId);
    }
  }

}

RateLimiter.prototype.getRemainingFrames = function(characterId) {

  /*
   * RateLimiter.getRemainingFrames
   * Returns the number of frames until the character falls under the limit again
   */

  // Every call is an opportunity to drop expired entries
  this.prune();

  let ticks = this.getRecentMessages(characterId);

  if(ticks.length < this.maxMessages) {
    return 0;
  }

  // Unblocked when the oldest message that still counts towards the limit leaves the window
  let currentTick = gameServer.gameLoop.getCurrentTick();

  return Math.max(0, ticks[ticks.length - this.maxMessages] + this.windowFrames - currentTick);

}

RateLimiter.prototype.record = function(characterId) {

  /*
   * RateLimiter.record
   * Records a message and returns true when the character exceeds the limit
   */

  // Every call is an opportunity to drop expired entries
  this.prune();

  let currentTick = gameServer.gameLoop.getCurrentTick();
  let ticks = this.getRecentMessages(characterId);

  // Record the message
  ticks.push(currentTick);

  // Determine the index of the first message still inside of the window and evict everything before it at once
  let index = ticks.findIndex((tick) => currentTick - tick < this.windowFrames);

  if(index > 0) {
    ticks = ticks.slice(index);
  }

  this.setRecentMessages(characterId, ticks);

  return ticks.length > this.maxMessages;

}

export { RateLimiter };
