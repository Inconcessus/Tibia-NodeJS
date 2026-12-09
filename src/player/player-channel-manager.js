const PlayerChannelManager = function(player) {

  /*
   * Class PlayerChannelManager
   * The manager for channels the player has joined
   */

  // Circular reference the player
  this.player = player;

  // Map of the opened channels
  this.openedGlobalChannels = new Map();

}

PlayerChannelManager.prototype.cleanup = function() {

  /*
   * PlayerChannelManager.cleanup
   * Cleans up all the channels the player is in
   */

  // Clean up all opened global channels
  for(let channel of this.openedGlobalChannels.values()) {
    channel.leave(this.player);
  }

}

PlayerChannelManager.prototype.remove = function(id) {

  /*
   * PlayerChannelManager.remove
   * Removes a single channel from the player's opened channels
   */

  this.openedGlobalChannels.delete(id);

}

PlayerChannelManager.prototype.add = function(channel) {

  /*
   * PlayerChannelManager.add
   * Adds a single channel to the player's opened channels
   */

  // Reference
  this.openedGlobalChannels.set(channel.getId(), channel);

}

export { PlayerChannelManager };
