import { Channel } from "./channel.js";
import { ChannelWritePacket, ChannelJoinPacket } from "../network/protocol.js";

// The namespace the channel cooldowns are stored under on the character
const COOLDOWN_TYPE = "channel";

const GlobalChannel = function(id, name, cooldownSeconds = 0) {

  /*
   * Class GlobalChannel
   * Wrapper for channels that are global for the gameserver and can be joined by players.
   */

  // Inherits from channel
  Channel.call(this, id, name);

  // Parameter to save what characters are in the channel
  this.members = new Set();

  // Channels may enforce a cooldown between messages from the same character
  this.cooldownMilliseconds = 1E3 * cooldownSeconds;

}

GlobalChannel.prototype = Object.create(Channel.prototype);
GlobalChannel.prototype.constructor = GlobalChannel;

GlobalChannel.prototype.has = function(player) {

  /*
   * GlobalChannel.has
   * Returns true if a player is inside a channel
   */

  return this.members.has(player);

}

GlobalChannel.prototype.join = function(player) {

  /*
   * GlobalChannel.join
   * Adds a player to this particular global channel
   */

  if(this.has(player)) {
    return;
  }

  // Create circular reference
  this.members.add(player);

  // Circular reference
  player.channelManager.add(this);

  // Write join channel packet
  player.write(new ChannelJoinPacket(this));

}

GlobalChannel.prototype.leave = function(player) {

  /*
   * GlobalChannel.leave
   * Removes a player from this particular global channel
   */

  if(!this.has(player)) {
    return;
  }

  // Delete circular reference
  this.members.delete(player);

  // Circular dereference
  player.channelManager.remove(this.getId());

}

GlobalChannel.prototype.getPlayers = function() {

  /*
   * GlobalChannel.getPlayers
   * Returns a copy of the players subscribed to the channel so callers cannot mutate the membership
   */

  return new Set(this.members);

}

GlobalChannel.prototype.hasCooldown = function() {

  /*
   * GlobalChannel.hasCooldown
   * Returns true when the channel makes its members wait between messages
   */

  return this.cooldownMilliseconds > 0;

}

GlobalChannel.prototype.canSend = function(player) {

  /*
   * GlobalChannel.canSend
   * Returns true if the player is not on the message cooldown of this channel
   */

  if(!this.hasCooldown()) {
    return true;
  }

  let remaining = player.cooldownHandler.getRemaining(COOLDOWN_TYPE, this.getId());

  if(remaining === 0) {
    return true;
  }

  let seconds = Math.ceil(remaining / 1E3);
  player.sendCancelMessage(`You must wait another ${seconds} seconds before sending a message to this channel.`);

  return false;

}

GlobalChannel.prototype.send = function(player, clientPacket) {

  /*
   * GlobalChannel.send
   * Sends a message to all subscribers in the global channel
   */

  // Save when the character last spoke in this channel
  if(this.hasCooldown()) {
    player.cooldownHandler.start(COOLDOWN_TYPE, this.getId(), this.cooldownMilliseconds);
  }

  // Create a channel packet
  let packet = new ChannelWritePacket(
    this.getId(),
    player.getName(),
    clientPacket.message,
    player.getTextColor()
  );

  // Broadcast to all members that are not ignoring the sender
  for(let member of this.getPlayers()) {

    if(member.ignorelist.has(player.getCharacterId())) {
      continue;
    }

    member.write(packet);

  }

}

export { GlobalChannel };
