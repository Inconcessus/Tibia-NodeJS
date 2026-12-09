// Patch
import "./src/core/__proto__.js";

// Load server configuration
import CONFIG from "./config.json" with {"type": "json"};

import { GameServer } from "./src/server/gameserver.js";

function init() {

  /*
   * Function main
   * Function called when the engine script is executed
   */

  console.log(`Starting the NodeJS Forby Open Tibia Server version ${CONFIG.SERVER.VERSION}`);
  
  // Attach the gameserver to the process and initialize
  global.gameServer = new GameServer();
  gameServer.initialize();

  // Signal interrupt received: gracefully shut the gameserver down
  process.on("SIGINT", gameServer.scheduleShutdown.bind(gameServer, CONFIG.SERVER.MS_SHUTDOWN_SCHEDULE));
  process.on("SIGTERM", gameServer.scheduleShutdown.bind(gameServer, CONFIG.SERVER.MS_SHUTDOWN_SCHEDULE));

}

init();
