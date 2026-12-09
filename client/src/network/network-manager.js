import { NetworkStatistics } from "./network-statistics.js";
import { LoginSystem } from "./login-system.js";
import { PacketHandler } from "./packet-handler.js";
import { PacketReader } from "./packet-reader.js";

const NetworkManager = function() {

  /*
   * Class NetworkManager
   * Handles networking over the websocket
   */

  // Whether connected to the gameserver
  this.connected = false;
  this.socket = null;

  this.networkStatistics = new NetworkStatistics(this);

  // Communication with the login server
  this.loginSystem = new LoginSystem(this);

  // The handler for all incoming gameserver packets
  this.packetHandler = new PacketHandler();

}

NetworkManager.prototype.connect = function({ subdomain, token }) {

  /*
   * NetworkManager.connect
   * Connects to the websocket gameserver
   */

  // Use a secure websocket when the client itself is served over HTTPS
  let protocol = (location.protocol === "https:") ? "wss:" : "ws:";

  // The gameserver is the root of the realm subdomain, reached through nginx on the client's own host
  let url = new URL(`${protocol}//${subdomain}.${location.host}`);

  // Open the websocket connection: binary transfer of data and pass the token and protocol version
  url.searchParams.set("token", token);
  this.socket = new WebSocket(url.toString(), String(PROTOCOL_VERSION));
  this.socket.binaryType = "arraybuffer";

  // Attach callbacks
  this.socket.onopen = this.handleConnection.bind(this);
  this.socket.onmessage = this.handlePacket.bind(this);
  this.socket.onclose = this.handleClose.bind(this);
  this.socket.onerror = this.handleError.bind(this);

}

NetworkManager.prototype.close = function() {

  /*
   * NetworkManager.close
   * Closes the socket to the gameserver
   */

  if(this.socket === null || this.socket.readyState >= WebSocket.CLOSING) {
    return;
  }

  return this.socket.close();

}

NetworkManager.prototype.isConnected = function() {

  /*
   * NetworkManager.isConnected
   * Returns true if the network manager is connected to the gameserver
   */

  return this.connected;

}

NetworkManager.prototype.readPacket = function(packet) {

  /*
   * NetworkManager.readPacket
   * Reads a packet received from the gameserver
   */

  // What operation the server sends is the first byte
  switch(packet.readUInt8()) {
  
    // A remove friend is requested
    case CONST.PROTOCOL.SERVER.FRIENDLIST: {
      return gameClient.player.friendlist.setFriends(packet.readFriendlist());
    }

    // The names ignored by the character
    case CONST.PROTOCOL.SERVER.IGNORELIST: {
      gameClient.player.ignored = new Set(packet.readIgnorelist());
      gameClient.interface.modalManager.getModal("ignore-modal").render();
      return;
    }

    case CONST.PROTOCOL.SERVER.TILE: {
      return this.packetHandler.handleTilePacket(packet.readTilePacket());
    }
  
    case CONST.PROTOCOL.SERVER.MESSAGE_CANCEL: {
      return this.packetHandler.handleCancelMessage(packet.readString());
    }
  
    case CONST.PROTOCOL.SERVER.TARGET: {
      return this.packetHandler.handleSetTarget(packet.readUInt32());
    }

    case CONST.PROTOCOL.SERVER.EQUIPMENT: {
      return this.packetHandler.handleChangeEquipment(packet.readEquipment());
    }

    case CONST.PROTOCOL.SERVER.OUTFIT: {
      return this.packetHandler.handleChangeOutfit(packet.readChangeOutfit());
    }
  
    case CONST.PROTOCOL.SERVER.CLOSE_TEXT: {
      return gameClient.interface.modalManager.closeCurrentModal();
    }

    case CONST.PROTOCOL.SERVER.ITEM_TEXT: {
      return this.packetHandler.handleReadText(packet.readReadable());
    }
  
    case CONST.PROTOCOL.SERVER.STATE_SERVER: {
      return this.packetHandler.handleServerData(packet);
    }
  
    case CONST.PROTOCOL.SERVER.CHANNEL_JOIN: {
      return this.packetHandler.handleOpenChannel(packet.readOpenChannel());
    }
  
    case CONST.PROTOCOL.SERVER.MAGIC_EFFECT: {
      return this.packetHandler.handleSendMagicEffect(packet.readMagicEffect());
    }
  
    case CONST.PROTOCOL.SERVER.DISTANCE_EFFECT: {
      return this.packetHandler.handleSendDistanceEffect(packet.readDistanceEffect());
    }
  
    case CONST.PROTOCOL.SERVER.CREATURE_STATE: {
      return this.packetHandler.handleEntityReference(packet.readCreatureInfo());
    }
  
    case CONST.PROTOCOL.SERVER.CONTAINER_CLOSE: {
      return gameClient.player.containerSystem.removeContainer(packet.readUInt32());
    }
  
    case CONST.PROTOCOL.SERVER.SKILLS: {
      return this.packetHandler.handleSkillPacket(packet.readSkills());
    }

    case CONST.PROTOCOL.SERVER.SKILL: {
      return this.packetHandler.handleSkill(packet.readSkill());
    }

    case CONST.PROTOCOL.SERVER.EXPERIENCE: {
      return this.packetHandler.handleExperience(packet.readExperience());
    }

    case CONST.PROTOCOL.SERVER.COMBAT_EVENT: {
     return this.packetHandler.handleCombatEvent(packet.readCombatEvent());
    }

    case CONST.PROTOCOL.SERVER.LATENCY: {
     return this.networkStatistics.pongLatency();
    }
  
    case CONST.PROTOCOL.SERVER.CREATURE_MOVE: {
      return this.packetHandler.handleCreatureServerMove(packet.readEntityMove());
    }
  
    case CONST.PROTOCOL.SERVER.CONTAINER: {
      return gameClient.player.containerSystem.openContainer(packet.readContainerPacket());
    }

    case CONST.PROTOCOL.SERVER.CONTAINER_WEIGHT: {
      return gameClient.player.containerSystem.updateContainerWeight(packet.readContainerWeightPacket());
    }

    case CONST.PROTOCOL.SERVER.MAILBOX: {
      return gameClient.interface.updateMailbox(packet.readUInt16());
    }
  
    case CONST.PROTOCOL.SERVER.PLAYER_STATE: {
      return this.packetHandler.handleAcceptLogin(packet.readPlayerState());
    }
  
    case CONST.PROTOCOL.SERVER.CHUNK: {
      return this.packetHandler.handleChunk(packet.readChunkData());
    }
  
    case CONST.PROTOCOL.SERVER.SERVER_ERROR: {
      return this.packetHandler.handleServerError(packet.readString());
    }

    case CONST.PROTOCOL.SERVER.MESSAGE_SERVER: {
      return this.packetHandler.handleServerMessage(packet.readServerMessage());
    }
  
    case CONST.PROTOCOL.SERVER.CREATURE_REMOVE: {
      return this.packetHandler.handleEntityRemove(packet.readUInt32());
    }
  
    case CONST.PROTOCOL.SERVER.TRADE_CANCEL: {
      return this.packetHandler.handleTradeCancelPacket();
    }

    case CONST.PROTOCOL.SERVER.TRADE_ACCEPT: {
      return this.packetHandler.handleTradeAcceptPacket(packet.readAcceptTrade());
    }

    case CONST.PROTOCOL.SERVER.TRADE_COMPLETE: {
      return this.packetHandler.handleTradeCompletePacket();
    }

    case CONST.PROTOCOL.SERVER.CREATURE_TELEPORT: {
      return this.packetHandler.handleEntityTeleport(packet.readCreatureTeleport());
    }
  
    case CONST.PROTOCOL.SERVER.MESSAGE_PRIVATE: {
      return this.packetHandler.handleReceivePrivateMessage(packet.readPrivateMessage());
    }
  
    case CONST.PROTOCOL.SERVER.PLAYER_STATUS: {
      return this.packetHandler.handlePlayerStatus(packet.readPlayerStatus());
    }

    case CONST.PROTOCOL.SERVER.WORLD_TIME: {
      return this.packetHandler.handleWorldTime(packet.readUInt32());
    }

    case CONST.PROTOCOL.SERVER.CREATURE_MESSAGE: {
      return this.packetHandler.handleChannelMessage(packet.readChannelMessage());
    }
  
    case CONST.PROTOCOL.SERVER.CONDITION: {
      return this.packetHandler.handleConditionPacket(packet.readConditionPacket());
    }

    case CONST.PROTOCOL.SERVER.EMOTE: {
      return this.packetHandler.handleEmote(packet.readDefaultMessage());
    }

    case CONST.PROTOCOL.SERVER.OUTFITS: {
      return gameClient.player.setAvailableOutfits(packet.readAvailableOutfits());
    }

    case CONST.PROTOCOL.SERVER.CREATURE_SAY: {
      return this.packetHandler.handleCreatureMessage(packet.readCreatureMessage());
    }

    case CONST.PROTOCOL.SERVER.CREATURE_PROPERTY: {
      return this.packetHandler.handlePropertyChange(packet.readProperty());
    }

    case CONST.PROTOCOL.SERVER.DEATH: {
      return gameClient.showDeathScreen();
    }

    default:
      throw("An unknown packet was received from the server.");
  
  }

}

NetworkManager.prototype.send = function(packet) {

  /*
   * NetworkManager.send
   * Writes a packet to the gameserver
   */

  // Not connected to the gameserver
  if(!this.isConnected()) {
    return;
  }

  this.networkStatistics.recordPacket(packet);

  // Just write the buffer over the websocket
  this.socket.send(packet.getBuffer());

}

NetworkManager.prototype.fetchArrayBuffer = async function(filename) {

  /*
   * NetworkManager.fetchArrayBuffer
   * Uses the fetch API get an arraybuffer
   */

  let response = await fetch(`/data/${DATA_VERSION}/${filename}`);

  if(!response.ok) {
    throw new Error(`Could not load ${filename}: HTTP ${response.status}.`);
  }

  return response.arrayBuffer();

}

NetworkManager.prototype.loadGameFilesServer = async function() {

  /*
   * NetworkManager.loadGameFilesServer
   * Connects to the server websocket at the remote host and port
   */

  gameClient.interface.showInformation("Loading game assets from network.");

  let filenames = new Array("Tibia.spr", "Tibia.dat");

  let [ dataSprites, dataObjects ] = await Promise.all(filenames.map(this.fetchArrayBuffer));

  // Load the sprites and data objects
  gameClient.spriteDirectory.load("Tibia.spr", dataSprites);
  gameClient.dataObjects.load("Tibia.dat", dataObjects);

  // Cache only after both files have been parsed successfully
  gameClient.database.storeFile("Tibia.spr", dataSprites, gameClient.spriteDirectory.getVersion());
  gameClient.database.storeFile("Tibia.dat", dataObjects, gameClient.dataObjects.getVersion());

}

NetworkManager.prototype.handlePacket = function(event) {

  /*
   * NetworkManager.handlePacket
   * Handles an incoming binary message
   */

  // Wrap the buffer in a readable packet
  let packet = new PacketReader(event.data);

  this.networkStatistics.recordPacket(packet);

  // Can still read the packet
  while(packet.isReadable()) {
    this.readPacket(packet);
  }

}

NetworkManager.prototype.handleError = function(event) {

  /*
   * NetworkManager.handleError
   * Gracefully handle websocket errors
   */

  gameClient.interface.modalManager.open("floater-connecting", "Could not connect to the gameserver.");

}

NetworkManager.prototype.handleClose = function(event) {

  /*
   * NetworkManager.handleClose
   * Callback function for when the websocket connection is closed
   */

  let wasConnected = this.connected;

  // Set connected to false
  this.connected = false;
  this.socket = null;

  if(!wasConnected || !gameClient.renderer) {
    return;
  }

  // A death packet already froze the client on its final frame: leave it be
  if(gameClient.deathScreenActive) {
    return;
  }

  gameClient.reset();

}

NetworkManager.prototype.handleConnection = function(event) {

  /*
   * NetworkManager.handleConnection
   * Callback fired when connected to the gameserver
   */

  this.connected = true;

}

export { NetworkManager };
