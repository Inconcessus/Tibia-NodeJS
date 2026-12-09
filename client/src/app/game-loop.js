const GameLoop = function(frameCallback) {

  /*
   * Class GameLoop
   * Wrapper for the game loop that executes as fast as possible allowed by the client
   */

  // Callback fired every frame
  this.frameCallback = frameCallback;

  // State
  this.running = false;
  this.time = 0;
  this.request = null;

}

GameLoop.prototype.isRunning = function() {

  /*
   * GameLoop.isRunning
   * Returns true if the game loop is running
   */

  return this.running;

}

GameLoop.prototype.init = function() {

  /*
   * GameLoop.init
   * Initializes the game loop
   */

  if(this.running) {
    return;
  }

  // Set running
  this.running = true;
  this.time = performance.now();

  // Start looping on the next animation frame
  this.request = requestAnimationFrame(this.loop.bind(this));

}

GameLoop.prototype.abort = function() {

  /*
   * GameLoop.abort
   * Aborts the currently running gameloop
   */

  this.running = false;
  this.time = 0;

  if(this.request !== null) {
    cancelAnimationFrame(this.request);
    this.request = null;
  }

}

GameLoop.prototype.getInternalTime = function() {

  /*
   * GameLoop.getInternalTime
   * Returns the internal game time
   */

  // Events can be created after connecting but before the first animation frame
  if(!this.running) {
    return performance.now();
  }

  return this.time;

}

GameLoop.prototype.loop = function(time) {

  /*
   * GameLoop.loop
   * Main body of the internal game loop running as fast as possible
   */

  // The internal loop was aborted: stop running
  if(!this.running) {
    return;
  }

  // High resolution timestamp
  this.time = time;
  this.request = null;

  // A thrown frame must never kill the loop: reschedule in finally so the next frame always draws
  try {
    this.frameCallback(time);
  } catch(exception) {
    this.handleFrameException(exception);
  } finally {
    if(this.running) {
      this.request = requestAnimationFrame(this.loop.bind(this));
    }
  }

}

GameLoop.prototype.handleFrameException = function(exception) {

  /*
   * GameLoop.handleFrameException
   * A frame threw: log it and surface it on screen so the client keeps running instead of freezing
   */

  // The error is already on screen: stay silent so a per-frame throw cannot spam the console or modal
  if(gameClient.interface.isShowingError()) {
    return;
  }

  console.error(exception);

  gameClient.interface.showError(exception);

}

export { GameLoop };
