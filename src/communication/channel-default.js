import CONST from "#const/constants.json" with { "type": "json" };
import { Channel } from "./channel.js";

const DefaultChannel = function(id, name) {

  /*
   * Class DefaultChannel
   * Wrapper for the default channel that broadcasts to all characters inside a particular range
   */

  // Inherits from channel
  Channel.call(this, id, name);

}

DefaultChannel.prototype = Object.create(Channel.prototype);
DefaultChannel.prototype.constructor = DefaultChannel;

DefaultChannel.prototype.sendLoudness = function(loudness, player, message) {

  /*
   * DefaultChannel.sendLoudness
   * Sends a message to all players near this player in the gameworld
   */

  let handler = player.speechHandler;

  // Broadcast to the gameworld at a range determined by how loudly the player speaks
  switch(loudness) {
    case CONST.LOUDNESS.WHISPER: return handler.internalCreatureWhisper(message, player.getTextColor());
    case CONST.LOUDNESS.YELL: return handler.internalCreatureYell(message, player.getTextColor());
    default: return handler.internalCreatureSay(message, player.getTextColor());
  }

}

DefaultChannel.prototype.send = function(player, packet) {

  /*
   * DefaultChannel.send
   * Sends a spoken message to the gameworld and to the NPCs that are nearby
   */

  let message = packet.message;

  this.sendLoudness(packet.loudness, player, message);

  // Go over all the NPCs that are nearby in the game world
  for(let chunk of gameServer.world.getSpectatingChunks(player.getPosition())) {
    for(let npc of chunk.npcs) {
      npc.conversationHandler.listen(player, message);
    }
  }

}

export { DefaultChannel };
