import CONFIG from "#config" with { "type": "json" };
import { ServerLogger } from "./logger.js";

const GameLoop = function(interval, callback) {

  /*
   * Class GameLoop
   * Wrapper for the main gameserver loop
   */

  this.tickStart = null;
  this.nextScheduledTick = null

  // The loop counter
  this.internalTickCounter = 0;
  this.executionTime = 0;

  // Callback function fired every loop tick at an interval
  this.tickCallback = callback;
  this.tickInterval = interval;

  // The logger is attached to the game loop
  this.logger = new ServerLogger();

}

GameLoop.prototype.initialize = function() {

  /*
   * GameLoop.initialize
   * Delegates to the internal looping function
   */

  // Start the loop
  this.loop();

}

GameLoop.prototype.getCurrentTick = function() {

  /*
   * GameLoop.getCurrentTick
   * Returns the current game server frame from the event queue
   */

  return this.internalTickCounter;

}

GameLoop.prototype.getDataDetails = function() {

  /*
   * GameLoop.getDataDetails
   * Gets the data details (received & sent) from the network manager
   */

  return new Object({
    "tick": this.getCurrentTick(),
    "executionTime": this.getExecutionTime()
  });

}

GameLoop.prototype.getExecutionTime = function() {

  /*
   * GameLoop.getExecutionTime
   * Returns the execution time since the last call to this function
   */

  let executionTime = this.executionTime;
  this.executionTime = 0;
  return executionTime;

}

GameLoop.prototype.getTickInterval = function() {

  /*
   * GameLoop.getTickInterval
   * Returns the tick interval of the gameloop in ms
   */

  return this.tickInterval;

}

GameLoop.prototype.getNumberOfTicksPerSecond = function() {

  /*
   * GameLoop.getNumberOfTicksPerSecond
   * Returns the number of ticks executed per second
   */

  return Math.floor(1000 / this.getTickInterval());

}

GameLoop.prototype.tickModulus = function(modulus) {

  /*
   * GameLoop.tickModulus
   * Only returns TRUE when the tick counter passes through the modulus parameter
   */

  return (this.getCurrentTick() % (this.getNumberOfTicksPerSecond() * modulus)) === 0;

}

GameLoop.prototype.estimateNextTimeoutMs = function() {

  /*
   * GameLoop.estimateNextTimeoutMs
   * Returns the timeout for the next tick corrected for the drift of the current tick
   */

  // Calculate the drift of the tick
  let gameLoopExecutionTime = (performance.now() - this.tickStart);

  // Keep track of how long execution was
  this.executionTime = this.executionTime + gameLoopExecutionTime;

  // Calculate the timeout for the next tick (subtract the execution time)
  return (this.getTickInterval() - gameLoopExecutionTime).clamp(0, this.getTickInterval());

}

GameLoop.prototype.loop = function() {

  /*
   * GameLoop.loop
   * This is the main looping function for the game server that is executed every server tick
   */

  // Server was closed: abort the loop
  if(gameServer.isClosed()) {
    return;
  }

  // Increment the tick counter
  this.internalTickCounter++
  this.tickStart = performance.now();

  // The game server callback that handles all gameserver logic
  this.tickCallback();

  // Delegate to the logger
  if(this.tickModulus(CONFIG.LOGGING.INTERVAL_SECONDS)) {
    this.logger.log();
  }

  // Backup the gameserver every configured interval: a failed backup must not crash the loop
  if(this.tickModulus(CONFIG.DATABASE.BACKUP_SECONDS)) {
    gameServer.sqliteDatabase.backup().catch(console.error);
  }

  // Report this world to the login server: driven by the tick so it stops when the loop does
  if(this.tickModulus(CONFIG.SERVER.STATUS.INTERVAL_SECONDS)) {
    gameServer.statusReporter.report();
  }

  // Send a ping to all clients
  if(this.tickModulus(CONFIG.SERVER.PING_INTERVAL_SECONDS)) {
    gameServer.HTTPServer.websocketServer.socketHandler.ping();
  }

  // Schedule the next tick
  this.nextScheduledTick = setTimeout(this.loop.bind(this), this.estimateNextTimeoutMs());

}

export { GameLoop };
