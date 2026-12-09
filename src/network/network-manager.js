import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import { PacketReader } from "./packet-reader.js";
import { PacketHandler } from "./packet-handler.js";

function NetworkManager() {

  /*
   * Class NetworkManager
   * Accepts all the incoming network messages and delegates to the appropriate handlers
   */

  // The handler for packets
  this.packetHandler = new PacketHandler(this);

  // Received and sent bytes
  this.recv = 0;
  this.sent = 0;

}

NetworkManager.prototype.writeOutgoingBuffer = function(gameSocket) {

  /*
   * NetworkManager.writeOutgoingBuffer
   * Flushes the outgoing network buffer to the client
   */

  // The socket is not open anymore
  if(!gameSocket.isOpen()) {
    return;
  }

  // No messages
  if(gameSocket.outgoingBuffer.isEmpty()) {
    return;
  }

  // Flush and send the outgoing buffer
  gameSocket.socket.send(gameSocket.outgoingBuffer.flush());

}

NetworkManager.prototype.handleIO = function(gameSocket) {

  /*
   * NetworkManager.handleIO
   * Handles buffered input and output for a game socket
   */

  // If controller read the incoming buffer
  if(gameSocket.isController()) {
    this.readIncomingBuffer(gameSocket);
  }

  // Always write
  this.writeOutgoingBuffer(gameSocket);

  // Keep statistics
  this.recv = this.recv + gameSocket.incomingBuffer.getBytesHandled();
  this.sent = this.sent + gameSocket.outgoingBuffer.getBytesHandled();

}

NetworkManager.prototype.getStatistics = function() {

  /*
   * NetworkManager.getStatistics
   * Returns networking statistics and resets the statistics
   */

  let recv = this.recv;
  let sent = this.sent;

  this.recv = 0;
  this.sent = 0;

  return { recv, sent }

}

NetworkManager.prototype.readIncomingBuffer = function(gameSocket) {

  /*
   * NetworkManager.readIncomingBuffer
   * Flushes the incoming network message buffer
   */

  // Read the messages that were buffered during this tick
  let messages = gameSocket.incomingBuffer.flushMessages();

  // No messages
  if(messages.length === 0) {
    return;
  }

  // Block excessively large client input per tick
  let length = 0;

  for(let message of messages) {
    length = length + message.length;
  }

  if(length > CONFIG.SERVER.MAX_PACKET_SIZE) {
    return gameSocket.terminate();
  }

  // Extend the idle lock if a packet is received
  gameSocket.player.idleHandler.extend();

  // Each websocket message is parsed with its own reader: a malformed message can never desync the parsing of the next one
  for(let message of messages) {

    // The socket may have been terminated or detached while handling a previous message
    if(!gameSocket.isOpen() || !gameSocket.isController()) {
      return;
    }

    this.readIncomingMessage(gameSocket, message);

  }

}

NetworkManager.prototype.readIncomingMessage = function(gameSocket, message) {

  /*
   * NetworkManager.readIncomingMessage
   * Parses the game packets from a single websocket message
   */

  // Class to easily read a buffer sequentially
  let packet = new PacketReader(message);

  // A message may contain multiple game packets
  while(packet.isReadable(1)) {

    // Prevent reading the buffer if the socket was terminated (e.g., an unknown opcode) or destroyed
    if(!gameSocket.isOpen() || !gameSocket.isController()) {
      return;
    }

    // Handling client packets is dangerous: wrap and log errors
    try {
      this.readGamePacket(gameSocket, packet);
    } catch(error) {
      console.error(error);
      return gameSocket.terminate();
    }

  }

}

NetworkManager.prototype.readGamePacket = function(gameSocket, packet) {

  /*
   * NetworkManager.readGamePacket
   * Reads a single packet from the passed buffer
   */

  // The packet operational code
  switch(packet.readUInt8()) {

    // Adding friend packet is received
    case CONST.PROTOCOL.CLIENT.FRIEND_ADD: {
      return gameSocket.player.friendlist.add(packet.readString());
    }

    // Remove friend packet is received
    case CONST.PROTOCOL.CLIENT.FRIEND_REMOVE: {
      return gameSocket.player.friendlist.remove(packet.readString());
    }

    // Ignoring a character is requested
    case CONST.PROTOCOL.CLIENT.IGNORE_ADD: {
      return gameSocket.player.ignorelist.add(packet.readString());
    }

    // No longer ignoring a character is requested
    case CONST.PROTOCOL.CLIENT.IGNORE_REMOVE: {
      return gameSocket.player.ignorelist.remove(packet.readString());
    }

    // Packet that requests looking at an item
    case CONST.PROTOCOL.CLIENT.THING_LOOK: {
      return this.packetHandler.handleItemLook(gameSocket.player, packet.readPositionAndIndex(gameSocket.player));
    }

    // An outfit change is requested
    case CONST.PROTOCOL.CLIENT.ROTATE_ITEM: {
      return gameSocket.player.useHandler.handleItemRotate(packet.readPositionAndIndex(gameSocket.player));
    }

    // An outfit change is requested
    case CONST.PROTOCOL.CLIENT.THING_USE: {
      return gameSocket.player.useHandler.handleItemUse(packet.readPositionAndIndex(gameSocket.player));
    }

    // An outfit change is requested
    case CONST.PROTOCOL.CLIENT.THING_USE_WITH: {
      return gameSocket.player.useHandler.handleActionUseWith(packet.readItemUseWith(gameSocket.player));
    }

    // An outfit change is requested
    case CONST.PROTOCOL.CLIENT.TRADE_REQUEST: {
      return gameSocket.player.useHandler.handleTradeWith(packet.readPositionAndIndex(gameSocket.player));
    }

    // An outfit change is requested
    case CONST.PROTOCOL.CLIENT.TRADE_ACCEPT: {
      return gameServer.world.tradeSystem.acceptTrade(gameSocket.player);
    }

    case CONST.PROTOCOL.CLIENT.TRADE_CANCEL: {
      return gameServer.world.tradeSystem.requestCancelTrade(gameSocket.player);
    }

    case CONST.PROTOCOL.CLIENT.OUTFIT: {
      return gameSocket.player.setOutfit(packet.readOutfit());
    }

    case CONST.PROTOCOL.CLIENT.WRITE_READABLE: {
      return gameSocket.player.writeReadable(packet.readString());
    }

    case CONST.PROTOCOL.CLIENT.CHANNEL_LEAVE: {
      return gameServer.world.channelManager.leaveChannel(gameSocket.player, packet.readChannel());
    }

    case CONST.PROTOCOL.CLIENT.CHANNEL_JOIN: {
      return gameServer.world.channelManager.joinChannel(gameSocket.player, packet.readChannel());
    }

    // An item move was requested
    case CONST.PROTOCOL.CLIENT.THING_MOVE: {
      return this.packetHandler.moveItem(gameSocket.player, packet.readMoveItem(gameSocket.player));
    }

    case CONST.PROTOCOL.CLIENT.TURN: {
      return this.packetHandler.handleTurn(gameSocket.player, packet.readChannel());
    }

    case CONST.PROTOCOL.CLIENT.CONTAINER_CLOSE: {
      return this.packetHandler.handleContainerClose(gameSocket.player, packet.readContainer());
    }

    case CONST.PROTOCOL.CLIENT.OPEN_KEYRING: {
      return gameSocket.player.containerManager.toggleKeyring();
    }

    case CONST.PROTOCOL.CLIENT.TARGET: {
      return this.packetHandler.handleTargetCreature(gameSocket.player, packet.readContainer());
    }

    case CONST.PROTOCOL.CLIENT.CHANNEL_MESSAGE: {
      return this.packetHandler.handlePlayerSay(gameSocket.player, packet.readClientMessage());
    }

    case CONST.PROTOCOL.CLIENT.LOGOUT: {
      return this.packetHandler.handleLogout(gameSocket, packet.discard());
    }

    case CONST.PROTOCOL.CLIENT.CHANNEL_PRIVATE_MESSAGE: {
      return gameServer.world.channelManager.handleSendPrivateMessage(gameSocket.player, packet.readPrivateMessage());
    }

    case CONST.PROTOCOL.CLIENT.MOVE: {
      return gameSocket.player.movementHandler.handleMovement(packet.readChannel());
    }

    // Request to open the parent of a container
    case CONST.PROTOCOL.CLIENT.CONTAINER_PARENT: {
      return gameSocket.player.containerManager.handleOpenParent(packet.readContainer());
    }

    // The player toggled their combat stance
    case CONST.PROTOCOL.CLIENT.COMBAT_STANCE: {
      return gameSocket.player.setStance(packet.readChannel());
    }

    // Unknown opcode: destroy the socket immediately
    default: {
      return gameSocket.socket.terminate();
    }

  }

}

export { NetworkManager };
