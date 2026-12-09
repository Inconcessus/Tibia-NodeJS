import CONST from "#const/constants.json" with { "type": "json" };
import { PacketBuffer } from "./packet-buffer.js";
import { SocketHealthHandler } from "./socket-health-handler.js";

import {
  FriendlistPacket,
  IgnorelistPacket,
  ConditionPacket,
  ServerErrorPacket,
  WorldTimePacket,
  PlayerStatePacket,
  SkillPacket,
  ServerStatePacket,
  ChunkPacket,
  EquipmentPacket,
  CreatureStatePacket,
  AvailableOutfitsPacket,
  ContainerPacket,
  MailboxPacket
} from "./protocol.js";

const GameSocket = function(socket) {

  /*
   * Class GameSocket
   * Wrapper for a websocket that is connected to the gameserver
   */

  // Wrap the websocket
  this.socket = socket;

  // Each websocket should reference a player in the gameworld (either controlling or spectating)
  this.player = null;

  // Time of initial connection
  this.connected = Date.now();

  // State variable to kick inactive sockets that no longer respond
  this.healthHandler = new SocketHealthHandler(this.socket);

  // Buffer incoming & outgoing messages are read and send once per server tick
  this.incomingBuffer = new PacketBuffer();
  this.outgoingBuffer = new PacketBuffer();

  // Attach the socket listeners
  this.socket.on("message", this.handleSocketData.bind(this));
  this.socket.on("error", this.handleSocketError.bind(this));

}

GameSocket.prototype.handleSocketError = function(gameSocket) {

  /*
   * GameSocket.handleSocketError
   * Delegates to the close socket handler
   */

  this.close();

}

GameSocket.prototype.detach = function() {

  /*
   * GameSocket.detach
   * Detaches the game socket from the player
   */

  this.player.socketHandler.detachSocket(this);

}

GameSocket.prototype.isController = function() {

  /*
   * GameSocket.isController
   * Returns true if the game socket is controlling the player 
   */

  // This is possible
  if(this.player === null) {
    return false;
  }

  // Must match the player controller
  return this === this.player.socketHandler.getController();

}

GameSocket.prototype.isOpen = function() {

  /*
   * GameSocket.isOpen
   * Returns true if the wrapped websocket is open and writable
   */

  return this.socket.readyState === this.socket.OPEN;

}

GameSocket.prototype.getAddress = function() {

  /*
   * GameSocket.getAddress
   * Returns the IPv[4|6] address parameters from the wrapped socket
   */

  return this.socket._socket.remoteAddress;

}

GameSocket.prototype.writeWorldState = function(player) {

  /*
   * GameSocket.writeWorldState
   * Writes the spectator login packets to the gameSocket for a particular player that describes the state of the game world
   */

  // Write the required server data to the client
  this.write(new ServerStatePacket());

  // Write the world chunks
  let neighbours = gameServer.world.getChunkFromWorldPosition(player.getPosition()).neighbours;

  // All chunks
  for(let chunk of neighbours) {
    this.write(new ChunkPacket(chunk));
  }

  // Write initial packets to the player
  this.write(new PlayerStatePacket(player));
  this.write(new EquipmentPacket(player.equipment));
  this.write(new ContainerPacket(player.getTradebox()));
  this.write(new ConditionPacket(player.conditionHandler));
  this.write(new SkillPacket(player.skills));
  this.write(new WorldTimePacket(gameServer.world.clock.getTime()));
  this.write(new FriendlistPacket(player.friendlist));
  this.write(new IgnorelistPacket(player.ignorelist));
  this.write(new AvailableOutfitsPacket(player.getAvailableOutfits()));
  this.write(new MailboxPacket(player.getMailbox()));

  // Write the creatures
  for(let chunk of neighbours) {
    for(let creature of chunk.getCreatures()) {
      this.write(new CreatureStatePacket(creature));
    }
  }

}

GameSocket.prototype.isLatencyPacket = function(buffer) {

  /*
   * GameSocket.isLatencyPacket
   * Returns true if the message is a latency request
   */

  return buffer.length === 1 && buffer[0] === CONST.PROTOCOL.CLIENT.LATENCY;

}

GameSocket.prototype.handleSocketData = function(buffer) {

  /*
   * GameSocket.handleSocketData
   * Handles incoming socket data
   */

  // Array buffer was not received
  if(!Buffer.isBuffer(buffer)) {
    return this.close();
  }

  // If latency request do not buffer: immediately write the response
  if(this.isLatencyPacket(buffer)) {
    return this.socket.send(Buffer.from([ CONST.PROTOCOL.SERVER.LATENCY ]));
  }

  // Only player controllers may interact with the server
  if(!this.isController()) {
    return;
  }

  // Buffer the incoming message. The buffers are read once per server tick
  this.incomingBuffer.add(buffer);

}

GameSocket.prototype.closeError = function(message) {

  /*
   * GameSocket.closeError
   * Closes the game socket with a particular error
   */

  this.socket.send(new ServerErrorPacket(message).getBuffer());

  // Gracefully close
  this.close();

}

GameSocket.prototype.write = function(packet) {

  /*
   * GameSocket.write
   * Writes a message to the outgoing buffer
   */

  // Add it
  this.outgoingBuffer.add(packet.getBuffer());

}

GameSocket.prototype.terminate = function() {

  /*
   * GameSocket.terminate
   * Terminates the websocket
   */

  this.socket.terminate();

}

GameSocket.prototype.close = function() {

  /*
   * GameSocket.close
   * Closes the websocket
   */

  this.socket.close();

}

GameSocket.prototype.closeAfterFlush = function() {

  /*
   * GameSocket.closeAfterFlush
   * Sends every buffered game packet before gracefully closing the websocket
   */

  if(!this.isOpen()) {
    return;
  }

  let buffer = this.outgoingBuffer.flush();

  if(buffer === null) {
    return this.close();
  }

  // WebSocket frames are ordered: issue the close frame only after the final game data was sent
  this.socket.send(buffer, this.close.bind(this));

}

export { GameSocket };
