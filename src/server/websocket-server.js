import CONFIG from "#config" with { "type": "json" };

import { GameSocket } from "../network/gamesocket.js";
import { WebsocketSocketHandler } from "../network/websocket-server-socket-handler.js";
import { CharacterCreator } from "../player/character-creator.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { VOCATION } from "../player/vocation.js";

import { WebSocketServer as Server } from "ws";

const WebsocketServer = function() {

  /*
   * Class WebsocketServer
   * Container for the websocket server that accepts incoming HTTP upgrades
   */

  this.creator = new CharacterCreator();

  // Create the websocket server: compression for chunks
  this.websocket = new Server({
    "noServer": true,
    "maxPayload": CONFIG.SERVER.MAX_PACKET_SIZE,
    "closeTimeout": 3000,
    "perMessageDeflate": this.getCompressionConfiguration()
  });

  // The handler for the sockets
  this.socketHandler = new WebsocketSocketHandler();

  // The main websocket server listener
  this.websocket.on("connection", this.handleConnection.bind(this));
  this.websocket.on("close", this.handleClose.bind(this));
  
}

WebsocketServer.prototype.getDataDetails = function() {

  /*
   * WebsocketServer.getDataDetails
   * Returns data details of the websocket server
   */

  // Expose this information
  return new Object({
    "sockets": this.socketHandler.getTotalConnectedSockets()
  });

}

WebsocketServer.prototype.upgrade = function(request, socket, head, payload) {

  /*
   * WebsocketServer.upgrade
   * Upgrades an accepted HTTP connection to WS
   */

  console.log(`Attempting to upgrading request from ${socket.id} to WS.`);

  // Otherwise handle the upgrade with the submitted account information
  this.websocket.handleUpgrade(request, socket, head, function upgradeWebsocket(websocket) {

    console.log(`Upgrade succesful for socket with id ${socket.id}.`);

    // Tell the websocket server the connection upgrade is succesful
    this.websocket.emit("connection", websocket, request, payload);

  }.bind(this));

}

WebsocketServer.prototype.rejectProtocol = function(request, socket, head) {

  /*
   * WebsocketServer.rejectProtocol
   * Drops an outdated client at the handshake, before the connection and login flow
   */

  // Upgrade and immediately close the socket
  this.websocket.handleUpgrade(request, socket, head, function upgradeWebsocket(websocket) {
    new GameSocket(websocket).closeError("Your client is out of date. Please reload the page to update.");
  });

}

WebsocketServer.prototype.close = function() {

  /*
   * WebsocketServer.close
   * Call to the web socket server to close it
   */

  console.log("The websocket server has started to close.");

  // Terminate all remaining socket connections
  this.socketHandler.disconnectClients();

  // Close the websocket server after all clients were forcefully terminated
  this.websocket.close();
  
}

WebsocketServer.prototype.handleClose = function() {

  /*
   * WebsocketServer.handleClose
   * Callback fired when the websocket server is closed: the database was already flushed and closed by
   * GameServer.shutdown while players were still present, so there is nothing to persist here
   */

  console.log("The websocket server has closed.");

}

WebsocketServer.prototype.handleConnection = function(socket, request, payload) {

  /*
   * WebsocketServer.handleConnection
   * Handles an incoming websocket connection that was upgraded from HTTP with a valid token
   */

  // Create a new class that wraps the connected socket
  let gameSocket = new GameSocket(socket);

  // The server is full
  if(this.socketHandler.isOverpopulated()) {
    return gameSocket.closeError("The server is currently overpopulated. Please try again later.");
  }

  // Server is in the process of shutting down: do not accept any new connections
  if(gameServer.isShutdown() || gameServer.isClosed()) {
    return gameSocket.closeError("The server is going offline. Please try again later.");
  }

  // The socket can be accepted
  this.acceptConnection(gameSocket, payload);

}

WebsocketServer.prototype.acceptConnection = function(gameSocket, payload) {

  /*
   * WebsocketServer.acceptConnection
   * Accepts the connection of the websocket
   */

  // Get the socket address
  console.log(`A client joined the server: ${gameSocket.getAddress()}`);

  // Attach the socket listeners for socket closure
  gameSocket.socket.on("close", this.handleSocketClose.bind(this, gameSocket));

  // Try logging in to a character
  this.handleLoginRequest(gameSocket, payload);

}

WebsocketServer.prototype.getCharacterData = function(payload) {

  /*
   * WebsocketServer.getCharacterData
   * Returns a character from the database or creates a new one
   */

  let result = gameServer.sqliteDatabase.getCharacter(payload.id);

  // Does not exist
  if(result === null) {
    return this.creator.create(payload.name, payload.sex);
  }

  try {

    // Overlay the saved character on the template so fields added since it was saved fall back to their blueprint defaults
    return this.creator.fromData(JSON.parse(result.data));

  } catch(error) {
    console.error(error);
    return null;
  }

}

WebsocketServer.prototype.applyAccountState = function(character, payload) {

  /*
   * WebsocketServer.applyAccountState
   * Writes the account state carried by the verified login token to the character
   */

  // Always set the character identifier, name, sex, and role from the login server packet
  character.characterId = payload.id;
  character.name = payload.name;
  character.sex = payload.sex;
  character.role = payload.role;
  character.accountId = payload.account;

  // Premium is authoritative in the login server: if premium is lost teleport to thais
  if(character.premium === true && !payload.premium) {

    if(character.vocation === VOCATION.CITIZEN) {
      character.position = WAYPOINTS.ROOKGAARD.copy();
    } else {
      character.position = WAYPOINTS.THAIS.copy();
    }

  }

  // Now set premium to the authoratative state
  character.premium = payload.premium;

}

WebsocketServer.prototype.handleLoginRequest = function(gameSocket, payload) {

  /*
   * WebsocketServer.handleLoginRequest
   * Handles a login request from a socket
   */

  // There was an error getting the player account
  let character = this.getCharacterData(payload);

  // Oof
  if(character === null) {
    return gameSocket.closeError("Player data is corrupt. Contact support.");
  }

  // The login server is authoritative over the account state on the character (e.g., premium)
  this.applyAccountState(character, payload);

  // Confirm only one character per account
  if(CONFIG.SERVER.UNIQUE_ACCOUNT) {
    for(let player of gameServer.world.playerHandler.getConnectedPlayers()) {
      if(player.getName().toLowerCase() !== payload.name.toLowerCase() && player.accountId === payload.account) {
        return gameSocket.closeError("Another character is already online.");
      }
    }
  }

  try {
    this.acceptCharacterConnection(gameSocket, character);
  } catch(error) {
    return gameSocket.closeError("Player data is corrupt. Contact support.");
  }

}

WebsocketServer.prototype.getCompressionConfiguration = function() {

  /*
   * WebsocketServer.getCompressionConfiguration
   * Returns the compression options for zlib used in ws
   */

  // Compression is disabled
  if(!CONFIG.SERVER.COMPRESSION.ENABLED) {
    return false;
  }

  // Compression options: level 1 is sufficient to reach ~85% percent compression for chunks
  return new Object({
    "clientNoContextTakeover": true,
    "serverNoContextTakeover": true,
    "threshold": CONFIG.SERVER.COMPRESSION.THRESHOLD,
    "zlibDeflateOptions": {
      "level": CONFIG.SERVER.COMPRESSION.LEVEL 
    }
  });

}

WebsocketServer.prototype.acceptCharacterConnection = function(gameSocket, data) {

  /*
   * WebsocketServer.acceptCharacterConnection
   * Accepts the connection of a character and adds it to the gameworld
   */

  // Save a reference to the game socket
  this.socketHandler.referenceSocket(gameSocket);

  // Attempt to get the player again in case of a race condition
  let existingPlayer = gameServer.world.playerHandler.getPlayerByName(data.name);

  // Not existing in the world: create a new player
  if(existingPlayer === null) {
    return gameServer.world.playerHandler.createNewPlayer(gameSocket, data);
  }

  // The player does not have a controller: attach to it
  if(!existingPlayer.socketHandler.hasController()) {
    return existingPlayer.socketHandler.attachController(gameSocket);
  }

  // What to do when this player is already online
  switch(CONFIG.SERVER.ON_ALREADY_ONLINE) {
    case "replace": return existingPlayer.socketHandler.attachController(gameSocket);
    case "spectate": return existingPlayer.socketHandler.addSpectator(gameSocket); 
    default: return gameSocket.closeError("This character is already online.");
  }

}

WebsocketServer.prototype.handleSocketClose = function(gameSocket) {

  /*
   * WebsocketServer.handleSocketClose
   * Closes a game socket and removes the player from the game world
   */

  console.log(`A socket has been closed: ${gameSocket.getAddress()}`);

  // Dereference from the list of gamesockets
  this.socketHandler.dereferenceSocket(gameSocket);

  // Socket closed without being referenced to a player yet (e.g., log in failure)
  if(gameSocket.player === null) {
    return;
  }

  // A controlling socket: remove player from gameworld and detach
  if(gameSocket.isController()) {
    gameServer.world.scheduleRemovePlayer(gameSocket.player);
  }

  // Spectators can detach
  gameSocket.detach();

}

export { WebsocketServer };
