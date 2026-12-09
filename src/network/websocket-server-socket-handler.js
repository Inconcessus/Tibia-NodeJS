import CONFIG from "#config" with { "type": "json" };

import { NetworkManager } from "./network-manager.js";

const WebsocketSocketHandler = function() {

  /*
   * Class WebsocketSocketHandler
   * The handler for all connected websockets
   */

  // Keep track of all connected sockets
  this.connectedSockets = new Set();

  // Manager for socket I/O
  this.networkManager = new NetworkManager();

}

WebsocketSocketHandler.prototype.getConnectedSockets = function() {

  /*
   * WebsocketSocketHandler.getConnectedSockets
   * Returns the set of all connnected sockets
   */

  return this.connectedSockets;

}

WebsocketSocketHandler.prototype.isOverpopulated = function() {

  /*
   * WebsocketSocketHandler.isOverpopulated
   * Returns true if the server has equal or more sockets connected than the configured maximum
   */

  return this.getTotalConnectedSockets() >= CONFIG.SERVER.ALLOW_MAXIMUM_CONNECTIONS;

}

WebsocketSocketHandler.prototype.getTotalConnectedSockets = function() {

  /*
   * WebsocketSocketHandler.getTotalConnectedSockets
   * Returns the number of connected sockets
   */

  return this.getConnectedSockets().size;

}

WebsocketSocketHandler.prototype.disconnectClients = function() {

  /*
   * WebsocketSocketHandler.disconnectClients
   * Disconnects all client connected to the webocket server
   */

  // Disconnecting all players captures all sockets
  gameServer.world.disconnectPlayers();

}

WebsocketSocketHandler.prototype.ping = function() {

  /*
   * WebsocketSocketHandler.ping
   * Pings all clients over the websocket protocol to disconnect stale connections
   */

  for(let gameSocket of this.getConnectedSockets()) {
    gameSocket.healthHandler.ping();
  }

}

WebsocketSocketHandler.prototype.flushSocketBuffers = function() {

  /*
   * WebsocketSocketHandler.flushSocketBuffers
   * Flushing the incoming and outgoing websocket buffer
   */

  for(let gameSocket of this.getConnectedSockets()) {
    this.networkManager.handleIO(gameSocket);
  }

}

WebsocketSocketHandler.prototype.referenceSocket = function(gameSocket) {

  /*
   * WebsocketSocketHandler.referenceSocket
   * Saves a reference to the gamesocket
   */

  this.connectedSockets.add(gameSocket);

}

WebsocketSocketHandler.prototype.dereferenceSocket = function(gameSocket) {

  /*
   * WebsocketSocketHandler.dereferenceSocket
   * Deletes a reference to the gamesocket
   */

  // Save the number of bytes written and sent over this socket
  this.connectedSockets.delete(gameSocket);

}

export { WebsocketSocketHandler };
