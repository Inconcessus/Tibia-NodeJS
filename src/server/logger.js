import CONFIG from "#config" with { "type": "json" };
import fs from "node:fs";
import path from "node:path";

const ServerLogger = function() {

  /*
   * Class ServerLogger
   * Logs internal server parameters to logfile
   */

  // Create a log directory
  fs.mkdirSync(CONFIG.LOGGING.DIRECTORY, { "recursive": true });

  // State to keep average game loop exec time
  this.time = performance.now();

  // Create writeable stream to disk
  if(CONFIG.LOGGING.FILENAME === "stdout") {
    this.logfile = process.stdout;
  } else {
    this.logfile = fs.createWriteStream(path.join(CONFIG.LOGGING.DIRECTORY, CONFIG.LOGGING.FILENAME));
  }

}

ServerLogger.prototype.writeLine = function(line) {

  /*
   * ServerLogger.writeLine
   * Writes an array of parameters to a line delimited by tabs
   */

  this.logfile.write(`${line}\n`);

}

ServerLogger.prototype.log = function() {

  /*
   * ServerLogger.log
   * Writes server diagnostics to logfile
   */

  // Difference since last read to normalize time unit
  let diff = 1E-3 * (performance.now() - this.time);

  let networkDetails = gameServer.HTTPServer.getDataDetails();
  let loopDetails = gameServer.gameLoop.getDataDetails();
  let worldDetails = gameServer.world.getDataDetails();
  let memoryUsage = process.memoryUsage().heapUsed / (1024 * 1024);
  let pathfinding = gameServer.world.lattice.pathfinder.getDataDetails();

  // Generate a logging message
  let message = new Object({
    "timestamp": new Date().toISOString(),
    "memory": memoryUsage.toFixed(0),
    "heapSize": gameServer.world.eventQueue.heap.size(),
    "heapHandled": gameServer.world.eventQueue.getEventsHandled(),
    "sockets": networkDetails.websocket.sockets,
    "players": gameServer.world.playerHandler.getNumberOfOnlinePlayers(),
    "bytesRead": Math.round(networkDetails.network.recv / diff), 
    "bytesWritten": Math.round(networkDetails.network.sent / diff),
    "pathRequests": pathfinding.requests,
    "pathIterations": pathfinding.iterations,
    "averageExecutionMs": Math.round(loopDetails.executionTime / 20),
    "tick": loopDetails.tick,
    "version": CONFIG.SERVER.VERSION,
    "worldId": CONFIG.SERVER.WORLD_ID,
    "uptime": Math.round(process.uptime()),
    "worldTime": worldDetails.time
  });

  this.writeLine(JSON.stringify(message));

  // Save for next time
  this.time = performance.now();

}

export { ServerLogger };
