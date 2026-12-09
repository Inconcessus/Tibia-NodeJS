import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

import http from "node:http";

import { TokenService } from "../network/token-service.js";
import { ROLES } from "../player/roles.js";

const StatusReporter = function() {

  /*
   * Class StatusReporter
   * Reports the state of this world to the login server on an interval
   */

  // Token service with the server secret
  this.tokenService = TokenService.fromServerConfig(CONFIG);

  // One connection is reused for every report instead of a handshake each time
  this.agent = new http.Agent({ "keepAlive": true, "maxSockets": 1 });

  // Why the last report was not accepted, or null when it was: only a change is worth a log line
  this.failure = null;

}

StatusReporter.prototype.getPlayers = function() {

  /*
   * StatusReporter.getPlayers
   * Returns the characters that are currently online
   */

  let players = new Array();

  for(let player of gameServer.world.playerHandler.getConnectedPlayers()) {

    // Staff never appear in the public online list: gods and gamemasters are hidden
    if(player.getRole() >= ROLES.GAMEMASTER) {
      continue;
    }

    players.push(new Object({
      "name": player.getName(),
      "level": player.getLevel(),
      "sex": player.getSex().getSex(),
      "vocation": player.getVocation().getVocation()
    }));

  }

  return players;

}

StatusReporter.prototype.getSnapshot = function(online) {

  /*
   * StatusReporter.getSnapshot
   * Returns what this world reports about itself
   */

  return new Object({
    "worldId": CONFIG.SERVER.WORLD_ID,
    "online": online,
    "timestamp": Date.now(),
    "version": CONFIG.SERVER.VERSION,
    "uptime": Math.round(process.uptime()),
    "tick": gameServer.gameLoop.getCurrentTick(),
    "worldTime": gameServer.world.getDataDetails().time,
    "memory": Math.round(process.memoryUsage().heapUsed / (1024 * 1024)),
    "sockets": gameServer.HTTPServer.websocketServer.socketHandler.getTotalConnectedSockets(),
    "events": gameServer.world.eventQueue.heap.size(),
    "players": this.getPlayers()
  });

}

StatusReporter.prototype.reportOffline = function() {

  /*
   * StatusReporter.reportOffline
   * Tells the login server that this world is going down
   */

  let request = this.report(false);

  if(request === null) {
    return;
  }

  // Nothing will be reported after this one: let the kept connection go
  request.on("close", () => this.agent.destroy());

}

StatusReporter.prototype.report = function(online = true) {

  /*
   * StatusReporter.report
   * Sends the snapshot to the login server, signed over the bytes that are actually transmitted
   */

  if(!CONFIG.SERVER.STATUS.ENABLED) {
    return null;
  }

  let body = Buffer.from(JSON.stringify(this.getSnapshot(online)));

  let options = new Object({
    "host": CONFIG.SERVER.STATUS.HOST,
    "port": CONFIG.SERVER.STATUS.PORT,
    "path": CONFIG.SERVER.STATUS.PATH,
    "method": "POST",
    "agent": this.agent,
    "headers": {
      "Content-Type": "application/json",
      "Content-Length": body.length,
      "X-World-Id": CONFIG.SERVER.WORLD_ID,
      "X-Signature": this.tokenService.signBody(CONFIG.SERVER.WORLD_ID, body)
    }
  });

  let request = http.request(options, this.handleResponse.bind(this));
  request.on("error", this.handleFailure.bind(this));
  request.end(body);

  return request;

}

StatusReporter.prototype.handleResponse = function(response) {

  /*
   * StatusReporter.handleResponse
   * The login server answered: anything but a plain acceptance is a configuration problem
   */

  response.resume();

  if(response.statusCode !== CONST.HTTP.NO_CONTENT) {
    return this.handleFailure(new Object({ "code": `refused with status ${response.statusCode}` }));
  }

  this.handleSuccess();

}

StatusReporter.prototype.handleFailure = function(error) {

  /*
   * StatusReporter.handleFailure
   * A login server that stays down says nothing new every five minutes: log a reason once each
   */

  if(this.failure === error.code) {
    return;
  }

  this.failure = error.code;

  console.error(`Could not report the world status to the login server: ${error.code}`);

}

StatusReporter.prototype.handleSuccess = function() {

  /*
   * StatusReporter.handleSuccess
   * Reports that the login server is reachable again after it was not
   */

  if(this.failure === null) {
    return;
  }

  this.failure = null;

  console.log("The world status is reaching the login server again.");

}

export { StatusReporter };
