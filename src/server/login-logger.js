import CONFIG from "#config-login" with { "type": "json" };

import fs from "node:fs";
import path from "node:path";

const LoginLogger = function() {

  /*
   * Class LoginLogger
   * Logs the HTTP requests served by the login server to logfile
   */

  // Create a log directory
  fs.mkdirSync(CONFIG.LOGGING.DIRECTORY, { "recursive": true });

  // Create writeable stream to disk
  if(CONFIG.LOGGING.FILENAME === "stdout") {
    this.logfile = process.stdout;
  } else {
    this.logfile = fs.createWriteStream(path.join(CONFIG.LOGGING.DIRECTORY, CONFIG.LOGGING.FILENAME));
  }

}

LoginLogger.prototype.writeLine = function(line) {

  /*
   * LoginLogger.writeLine
   * Writes a single line to the logfile
   */

  this.logfile.write(`${line}\n`);

}

LoginLogger.prototype.log = function(request, response) {

  /*
   * LoginLogger.log
   * Writes the request to logfile once the response to it has been sent
   */

  // Read while the socket is still attached to the request
  let ip = this.getClientAddress(request);

  // The query string is never logged: it is not where the login server takes its parameters
  let pathname = request.url.split("?", 1)[0];

  let start = performance.now();

  response.on("finish", () => this.writeLine(JSON.stringify({
    "timestamp": new Date().toISOString(),
    "ip": ip,
    "method": request.method,
    "path": pathname,
    "status": response.statusCode,
    "duration": Math.round(performance.now() - start),
    "agent": this.getUserAgent(request)
  })));

}

LoginLogger.prototype.getClientAddress = function(request) {

  /*
   * LoginLogger.getClientAddress
   * Returns the address of the client
   */

  let forwarded = request.headers["x-forwarded-for"];

  if(typeof forwarded !== "string") {
    return request.socket.remoteAddress;
  }

  // The proxy appends itself to the header: the client it forwarded for is the first entry
  return forwarded.split(",")[0].trim();

}

LoginLogger.prototype.getUserAgent = function(request) {

  /*
   * LoginLogger.getUserAgent
   * Returns what the client identified itself as, or null when it identified itself as nothing
   */

  let agent = request.headers["user-agent"];

  if(typeof agent !== "string") {
    return null;
  }

  return agent;

}

export { LoginLogger };
