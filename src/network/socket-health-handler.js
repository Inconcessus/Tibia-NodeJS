const SocketHealthHandler = function(socket) {

  /*
   * Class SocketHealthHandler
   * Wrapper for the socket health
   */

  this.socket = socket;
  this.alive = true;

  this.socket.on("pong", this.handlePong.bind(this));

}

SocketHealthHandler.prototype.handlePong = function(gameSocket) {
  
  /*
   * SocketHealthHandler.handlePong
   * Updates the state for the ping/pong
   */
  
  this.alive = true; 

} 

SocketHealthHandler.prototype.ping = function() {
  
  /*
   * SocketHealthHandler.ping
   * Requests a pong from the gamesocket
   */
  
  // Not alive from previous ping: bye bye
  if(!this.alive) {
    return this.socket.terminate();
  }
  
  // Set to not being alive: will be set to alive after receiving the pong
  this.alive = false;

  // Send a ping
  this.socket.ping();

}

export { SocketHealthHandler };
