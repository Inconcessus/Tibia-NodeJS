const SocketHandler = function(player) {

  /*
   * Class SocketHandler
   * Wrapper for sockets connectted to the player: these are 1) controller and N) spectators
   */

  // Reference the player it belongs to
  this.player = player;

  // A single controller and multiple possible spectators
  this.controllingSocket = null;
  this.spectators = new Set();

}

SocketHandler.prototype.write = function(buffer) {

  /*
   * SocketHandler.write
   * Writes a messsage to all the connected sockets
   */

  // Go over all the connected game sockets
  this.spectators.forEach(gameSocket => gameSocket.write(buffer));

}

SocketHandler.prototype.detachSocket = function(socket) {

  /*
   * SocketHandler.detachSocket
   * Detaches the passed { socket }
   */

  this.spectators.delete(socket);

  // Detach controller too
  if(this.controllingSocket === socket) {
    this.controllingSocket = null;
  }

}

SocketHandler.prototype.hasController = function() {

  /*
   * SocketHandler.hasController
   * Returns true if the player has a controlling socket
   */

  return this.controllingSocket !== null;

}

SocketHandler.prototype.attachController = function(gameSocket) {

  /*
   * SocketHandler.attachController
   * Attaches a controlling socket to the player
   */

  // If a logout event is scheduled: cancel it immediately
  if(this.player.logoutEvent) {
    this.player.logoutEvent.cancel();
  }

  // Another controller: close its own socket
  if(this.controllingSocket !== null) {
    this.controllingSocket.close();
  }

  // Reference new game socket
  this.controllingSocket = gameSocket;

  // A controller is automatically a spectator too
  this.addSpectator(gameSocket);

}

SocketHandler.prototype.getSpectators = function() {

  /*
   * SocketHandler.getSpectators
   * Returns the spectating sockets of the player
   */

  return this.spectators;

}

SocketHandler.prototype.disconnect = function(options = null) {

  /*
   * SocketHandler.disconnect
   * All spectators must be disconnected
   */

  for(let spectator of this.getSpectators()) {
    this.detachSocket(spectator);

    if(options !== null && options.flush) {
      spectator.closeAfterFlush();
    } else {
      spectator.close();
    }
  }

}

SocketHandler.prototype.getController = function() {

  /*
   * SocketHandler.getController
   * Returns the controlling game socket of the player
   */

  return this.controllingSocket;

}

SocketHandler.prototype.addSpectator = function(gameSocket) {

  /*
   * SocketHandler.addSpectator
   * Adds a new spectator to the player and writes the world state
   */

  // Reference
  this.spectators.add(gameSocket);

  // Reference the player in the game socket
  gameSocket.player = this.player;

  // Call to write the initial spectator packets
  gameSocket.writeWorldState(this.player);

}

export { SocketHandler };
