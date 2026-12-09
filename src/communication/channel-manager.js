import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { CommandHandler } from "./command-handler.js";
import { Condition } from "../combat/condition.js";
import { DefaultChannel } from "./channel-default.js";
import { GlobalChannel } from "./channel-global.js";
import { RateLimiter } from "../network/rate-limiter.js";
import { ChannelPrivatePacket } from "../network/protocol.js";

const ChannelManager = function() {

  /*
   * Class ChannelManager
   * Container for all channels in the world
   */

  // Public game server channels
  this.channels = new Map();

  // These channels are configured
  this.channels.set(CONST.CHANNEL.DEFAULT, new DefaultChannel(CONST.CHANNEL.DEFAULT, "Default"));
  this.channels.set(CONST.CHANNEL.WORLD, new GlobalChannel(CONST.CHANNEL.WORLD, "World"));
  this.channels.set(CONST.CHANNEL.TRADE, new GlobalChannel(CONST.CHANNEL.TRADE, "Trade", CONFIG.WORLD.TRADE_CHANNEL_COOLDOWN_SECONDS));
  this.channels.set(CONST.CHANNEL.HELP, new GlobalChannel(CONST.CHANNEL.HELP, "Help"));

  // Sending too many messages to any channel within the window mutes the player
  this.spamLimiter = new RateLimiter(CONFIG.WORLD.MUTE.MAX_MESSAGES, CONFIG.WORLD.MUTE.WINDOW_SECONDS);

  // The handler for chat commands from any channel
  this.commandHandler = new CommandHandler();

}

ChannelManager.prototype.send = function(player, packet) {

  /*
   * ChannelManager.send
   * Applies the chat policy that spans all channels and delegates the message to the channel
   */

  // A message that opens with the command prefix is a command: handle it first so it can never
  // reach a channel, whatever channel it was sent to and even while the player is muted
  if(this.commandHandler.isCommand(packet.message)) {
    return this.commandHandler.handle(player, packet.message);
  }

  let channel = this.getChannel(packet.id, player);

  // The channel must exist
  if(channel === null) {
    return;
  }

  // Muted players cannot write to any channel
  if(this.isPlayerMuted(player)) {
    return;
  }

  // The channel may refuse the message (e.g., a cooldown): refused messages do not count towards spam
  if(!channel.canSend(player)) {
    return;
  }

  // Sending messages too quickly mutes the player and drops the message
  if(this.handleSpamDetection(player)) {
    return;
  }

  channel.send(player, packet);

}

ChannelManager.prototype.isPlayerMuted = function(player) {

  /*
   * ChannelManager.isPlayerMuted
   * Returns true if the player is muted and informs them of the remaining duration
   */

  if(!player.hasCondition(CONST.CONDITION.MUTED)) {
    return false;
  }

  let remainingFrames = player.conditionHandler.getRemainingFrames(CONST.CONDITION.MUTED);
  let seconds = Math.ceil(remainingFrames * CONFIG.SERVER.MS_TICK_INTERVAL / 1E3);

  player.sendCancelMessage(`You are still muted for ${seconds} seconds.`);

  return true;

}

ChannelManager.prototype.handleSpamDetection = function(player) {

  /*
   * ChannelManager.handleSpamDetection
   * Records a message from the player and mutes them when they send too many within the window
   */

  // The player remains under the rate limit
  if(!this.spamLimiter.record(player.getCharacterId())) {
    return false;
  }

  // Muted: the window is reset and the player starts clean after the mute expires
  this.spamLimiter.clear(player.getCharacterId());

  // A single tick that lasts the whole mute: the partial remainder now persists across relog, so
  player.addCondition(new Condition(CONST.CONDITION.MUTED, 1, 1000 * CONFIG.WORLD.MUTE.MUTE_SECONDS));

  return true;

}

ChannelManager.prototype.getGuildChannel = function(player) {

  /*
   * ChannelManager.getGuildChannel
   * Returns the guild channel of the player
   */

  let guild = gameServer.world.guildSystem.getPlayerGuild(player.getCharacterId());

  if(guild === null) {
    return null;
  }

  return guild.getChannel();

}

ChannelManager.prototype.getChannel = function(cid, player) {

  /*
   * ChannelManager.getChannel
   * Returns a channel from the configured list of channels
   */

  // Map to the guild channel instead
  if(cid === CONST.CHANNEL.GUILD) {
    return this.getGuildChannel(player);
  }

  // If the chat identifier is not valid
  if(!this.channels.has(cid)) {
    return null;
  }

  return this.channels.get(cid);

}

ChannelManager.prototype.leaveChannel = function(player, cid) {

  /*
   * ChannelManager.leaveChannel
   * Allows a player to leave general channel with identifier ID
   */

  let channel = this.getChannel(cid, player);

  if(channel === null) {
    return player.sendCancelMessage("This channel does not exist.");
  }

  // Only global channels can be left: the default channel must always exist
  if(channel instanceof DefaultChannel) {
    return;
  }

  // Remove the player from the channel
  channel.leave(player);

}

ChannelManager.prototype.joinChannel = function(player, id) {

  /*
   * ChannelManager.joinChannel
   * Joins a player to a global channel with identifier id
   */

  let channel = this.getChannel(id, player);

  // Confirm the channel is valid and exists
  if(channel === null) {
    return player.sendCancelMessage("This channel does not exist.");
  }

  // Only global channels can be joined
  if(channel instanceof DefaultChannel) {
    return;
  }

  // Add the player to the channel
  channel.join(player);

}

ChannelManager.prototype.handleSendPrivateMessage = function(player, packet) {

  /*
   * ChannelManager.handleSendPrivateMessage
   * Sends a private message to the target gameSocket (references by name)
   */

  if(packet === null) {
    return;
  }

  if(packet.name === null || packet.message === null) {
    return;
  }

  // A private message that opens with the command prefix is a command: handle it and never deliver
  // it, so commands surface in chat nowhere
  if(this.commandHandler.isCommand(packet.message)) {
    return this.commandHandler.handle(player, packet.message);
  }

  let name = packet.name.toLowerCase();

  // Avoid sending messages to self
  if(name === player.getName().toLowerCase()) {
    return player.sendCancelMessage("You cannot send messages to yourself.");
  }

  // Get a reference to the gamesocket from the player name
  let targetPlayer = gameServer.world.playerHandler.getPlayerByName(name);

  // No player with this name
  if(targetPlayer === null) {
    return player.sendCancelMessage("A player with this name is not online.");
  }

  // The target ignores the sender: drop the message but appear identical to a successful delivery
  if(targetPlayer.ignorelist.has(player.getCharacterId())) {
    return;
  }

  targetPlayer.write(new ChannelPrivatePacket(player.getName(), packet.message));

}

export { ChannelManager };
