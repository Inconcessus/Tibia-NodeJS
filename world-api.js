import "./src/core/__proto__.js";

import { WorldApiServer } from "./src/server/world-api-server.js";

function main() {

  /*
   * Function main
   * Function called when the world API script is executed
   */

  console.log("Starting NodeJS Forby Open Tibia World API.");

  // Start
  global.worldApiServer = new WorldApiServer();
  global.worldApiServer.initialize();

  // Graceful close
  process.on("SIGINT", worldApiServer.server.close.bind(worldApiServer.server));
  process.on("SIGTERM", worldApiServer.server.close.bind(worldApiServer.server));

}

main();
