import "./src/core/__proto__.js";

import CONST from "#const/constants.json" with { "type": "json" };

import { LoginServer } from "./src/server/login-server.js";

function main() {

  /*
   * Function __main__
   * Function called when the initialization script is executed
   */
  
  console.log("Starting NodeJS Forby Open Tibia Login Server.");
  
  // Start
  global.loginServer = new LoginServer();
  global.loginServer.initialize();
 
  // Graceful close
  process.on("SIGINT", loginServer.server.close.bind(loginServer.server));
  process.on("SIGTERM", loginServer.server.close.bind(loginServer.server));

}

main();
