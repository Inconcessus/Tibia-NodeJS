import CONFIG from "#config" with { "type": "json" };
import { GameDatabase } from "../database/game-database.js";
import { WorldDatabase } from "../database/world-database.js";
import { GameLoop } from "./game-loop.js";
import { HTTPServer } from "./http-server.js";
import { StatusReporter } from "./status-reporter.js";

/*
 * The lifecycle statuses of the game server and its HTTP server
 */
const STATUS = {
  "OPENING": 0,
  "OPEN": 1,
  "CLOSING": 2,
  "CLOSED": 3
};

const GameServer = function() {

  /*
   * Class GameServer
   * Main container for the Tibia NodeJS Gameserver
   */

  // Connect to the information database that keeps all the server data
  this.database = new GameDatabase();

  // Reference the permanent sqlite database
  this.sqliteDatabase = new WorldDatabase(CONFIG.DATABASE.ACCOUNT_DATABASE);

  // Create the game loop with an interval and callback function
  this.gameLoop = new GameLoop(CONFIG.SERVER.MS_TICK_INTERVAL, this.coreLoop.bind(this));

  // Open the server for HTTP connections
  this.HTTPServer = new HTTPServer(CONFIG.SERVER.HOST, CONFIG.SERVER.PORT);

  // Reports the state of this world to the login server
  this.statusReporter = new StatusReporter();

  // State variables to keep the current server status
  this.serverStatus = STATUS.CLOSED;
  this.scheduledShutdown = null;

}

GameServer.prototype.isShutdown = function() {

  /*
   * GameServer.isShutdown
   * Returns true if the status of the gameserver is closing
   */

  return this.serverStatus === STATUS.CLOSING;

}

GameServer.prototype.initialize = function() {

  /*
   * GameServer.initialize
   * Initializes the game server and starts the internal game loop
   */

  // State variable to keep the current server status
  this.serverStatus = STATUS.OPEN;

  // Wait for data to load
  this.database.initialize();

  // Start the gameloop
  this.gameLoop.initialize();

  // Listen for incoming connections
  this.HTTPServer.listen();

  // Announce the world at once: the interval report is a minute away and until it arrives the
  // login server has nothing to say about a world that is already accepting players
  this.statusReporter.report();

}

GameServer.prototype.setServerStatus = function(serverStatus) {

  /*
   * GameServer.setServerStatus
   * Sets the server status to one the available server statuses
   */

  this.serverStatus = serverStatus;

}

GameServer.prototype.shutdown = async function() {

  /*
   * GameServer.shutdown
   * Shuts down the game server and disconnects all clients
   */

  // Inform operator
  console.log("The game server is shutting down.");

  this.setServerStatus(STATUS.CLOSED);

  // Say goodbye before the sockets go: the login server stops offering this world at once
  this.statusReporter.reportOffline();

  // The game loop halts the instant the status is CLOSED, so the world is frozen: persist it as one atomic snapshot while every player is still present, then close the database, before any socket teardown
  try {
    await this.sqliteDatabase.close();
  } catch(error) {
    console.error(error);
  }

  // Close the HTTP server (disconnects the now-persisted players)
  this.HTTPServer.close();

}

GameServer.prototype.scheduleShutdown = function(milliseconds) {

  /*
   * GameServer.scheduleShutdown
   * Schedules the server to shutdown in a configured time
   */

  // If previously scheduled: cancel
  clearInterval(this.scheduledShutdown);

  // The server is already shutting down or fully closed: immediately shut down
  if(this.isShutdown() || this.isClosed()) {
    return this.shutdown();
  }

  // Update the server status
  this.setServerStatus(STATUS.CLOSING);

  // Write to all connected sockets
  this.world.broadcastMessage(`The gameserver is going offline in ${Math.floor(1E-3 * milliseconds)} seconds. Please log out in a safe place.`);

  if(milliseconds === 0) {
    return this.shutdown();
  }

  console.log(`Scheduling server shutdown in ${Math.floor(1E-3 * milliseconds)} seconds.`);

  // Use the timeout function; not the event queue
  this.scheduledShutdown = setTimeout(this.shutdown.bind(this), milliseconds);

}

GameServer.prototype.coreLoop = function() {

  /*
   * GameServer.coreLoop
   * Callback function fired every time a server tick happens
   */

  // Handle the input / output buffers for all connected clients
  this.HTTPServer.websocketServer.socketHandler.flushSocketBuffers();

  // Complete a single tick in the world
  this.world.tick();

}

GameServer.prototype.isClosed = function() {

  /*
   * GameServer.isClosed
   * Returns true if the status of the gameserver is closed
   */

  return this.serverStatus === STATUS.CLOSED;

}

export { GameServer, STATUS };
