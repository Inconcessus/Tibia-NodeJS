import CONST from "#const/constants.json" with { "type": "json" };

import { EmotePacket, CreatureMessagePacket } from "../network/protocol.js";

const SpeechHandler = function(creature) {

  /*
   * Class SpeechHandler
   * Handler for creature speaking abilities
   */

  // Reference the parent creature
  this.creature = creature;

}

SpeechHandler.prototype.emote = function(emote, color) {

  /*
   * SpeechHandler.emote
   * Makes the creature say an emote with a particular color
   */
  
  if(emote === null) {
    return;
  }

  this.creature.informSpectatorsFloor(new EmotePacket(this.creature, emote, color));

}

SpeechHandler.prototype.internalCreatureYell = function(message, color) {

  /*
   * SpeechHandler.internalCreatureYell
   * Yells a message to characters several chunks away, well beyond the visible range but at most one floor up or down
   */

  const RADIUS = 4;

  // A yell carries far horizontally but only bleeds one floor above and below the yeller
  let position = this.creature.getPosition();
  let packet = new CreatureMessagePacket(this.creature, message.toUpperCase(), color, CONST.LOUDNESS.YELL);
  let chunks = gameServer.world.lattice.getChunksInRadius(position, RADIUS);

  // Go over all chunks in a radius and reach their players within one floor of the yeller
  for(let chunk of chunks) {
    chunk.internalBroadcastFloorRange(position.z - 1, position.z + 1, packet);
  }

}

SpeechHandler.prototype.internalCreatureSay = function(message, color) {

  /*
   * SpeechHandler.internalCreatureSay
   * Writes a creature message to all spectators
   */

  let packet = new CreatureMessagePacket(
    this.creature,
    message,
    color,
    CONST.LOUDNESS.SAY
  );

  return this.creature.informSpectatorsFloor(packet);

}

SpeechHandler.prototype.internalCreatureWhisper = function(message, color) {

  /*
   * SpeechHandler.internalCreatureWhisper
   * Whispers a message only to characters standing besides the creature
   */

  let packet = new CreatureMessagePacket(
    this.creature,
    message,
    color,
    CONST.LOUDNESS.WHISPER
  );

  return this.creature.informSpectatorsBesides(packet);

}

SpeechHandler.prototype.privateSay = function(player, message, color) {

  /*
   * SpeechHandler.privateSay
   * Writes a message that only a particular player can hear
   */

  let packet = new CreatureMessagePacket(
    this.creature,
    message,
    color,
    CONST.LOUDNESS.SAY
  );

  return player.write(packet);

}

export { SpeechHandler };
