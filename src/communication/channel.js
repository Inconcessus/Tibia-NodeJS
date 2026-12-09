const Channel = function(id, name) {

  /*
   * Class Channel
   * Base for classes that implement channels (e.g., default or global channels)
   */

  // Each channel has a readable name and identifier
  this.id = id;
  this.name = name;

}

Channel.prototype.getId = function() {

  /*
   * Channel.getId
   * Returns the ID of the channel
   */

  return this.id;

}

Channel.prototype.getName = function() {

  /*
   * Channel.getName
   * Returns the name of the channel
   */

  return this.name;

}

Channel.prototype.canSend = function(player) {

  /*
   * Channel.canSend
   * Returns true if the player is currently allowed to send a message to this channel
   */

  return true;

}

// Default no-op
Channel.prototype.send = Function.prototype;

export { Channel };
