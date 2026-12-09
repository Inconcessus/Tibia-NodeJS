import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { STATUS } from "./gameserver.js";
import http from "node:http";

import { TokenService } from "../network/token-service.js";
import { WebsocketServer } from "./websocket-server.js";

const HTTPServer = function(host, port) {

  /*
   * Class HTTPServer
   * Wrapper for NodeJS HTTP server to host the websocket server
   */

  // Save internal parameters
  this.host = host;
  this.port = port;

  // Sequential request identifiers
  this.socketIdentifier = 0;

  // Create the websocket server that handles network IO
  this.websocketServer = new WebsocketServer();

  // Verifies login tokens with the HMAC secret of this world
  this.tokenService = TokenService.fromServerConfig(CONFIG);

  // Default HTTP server: use a reverse proxy (Apache, NGINX) if you want to use TLS
  this.server = http.createServer();

  // Timeout in ms for sockets that do not upgrade to WS or fail to make a HTTP request
  this.server.timeout = 1000;

  // Delegate internal client error to HTTP error
  this.websocketServer.websocket.on("wsClientError", this.handleClientError.bind(this));

  // Upgrade of HTTP server to websocket protocol and check authentication with login server
  this.server.on("close", this.handleClose.bind(this));
  this.server.on("clientError", this.handleClientError.bind(this));
  this.server.on("connection", this.handleConnection.bind(this));
  this.server.on("error", this.handleError.bind(this));
  this.server.on("listening", this.handleListening.bind(this));
  this.server.on("request", this.handleRequest.bind(this));
  this.server.on("timeout", this.handleTimeout.bind(this));
  this.server.on("upgrade", this.handleUpgrade.bind(this));

  // Start the HTTP server as closed
  this.serverStatus = STATUS.CLOSED;

}

HTTPServer.prototype.close = function() {

  /*
   * HTTPServer.close
   * Closes the HTTP server
   */

  // Only when the HTTP Server is open
  if(this.serverStatus !== STATUS.OPEN) {
    return;
  }

  console.log("The HTTP server has started to close.");
  
  // Disconnect all the clients from the Websocket Server
  this.websocketServer.close();

  // Close all remaining idle HTTP connections
  this.server.closeAllConnections();

  // And close the HTTP server itself
  this.server.close();

}

HTTPServer.prototype.getDataDetails = function() {

  /*
   * HTTPServer.getDataDetails
   * Gets the data details (received & sent) from the network manager
   */

  return new Object({
    "websocket": this.websocketServer.getDataDetails(),
    "network": this.websocketServer.socketHandler.networkManager.getStatistics()
  });

}

HTTPServer.prototype.listen = function() {

  /*
   * HTTPServer.listen
   * Sets server to listening for incoming requests
   */

  // Can only work when the HTTP server is currently closed
  if(this.serverStatus !== STATUS.CLOSED) {
    return;
  }

  // Opening: only open when the listen callback fires
  this.serverStatus = STATUS.OPENING;

  // Delegate to the internal server
  this.server.listen(this.port, this.host);

}

HTTPServer.prototype.handleRequest = function(request, response) {

  /*
   * HTTPServer.handleRequest
   * Handles standard HTTP requests to the game server: we do not accept these and tell the client to upgrade to WS.
   */

  // Validation of request
  let status = this.validateHTTPRequest(request);

  // We must generate raw HTTP response
  if(status !== null) {
    return this.generateRawHTTPResponse(request.socket, status);
  }

  // We only accept websocket connections: tell the client to upgrade
  return this.generateRawHTTPResponse(request.socket, CONST.HTTP.UPGRADE_REQUIRED);

}

HTTPServer.prototype.parseURL = function(request) {

  /*
   * HTTPServer.parseURL
   * Safely parses the request URL: a malformed target (e.g. "//") returns null instead of throwing
   */

  try {
    return new URL(request.url, "http://localhost");
  } catch {
    return null;
  }

}

HTTPServer.prototype.validateHTTPRequest = function(request) {

  /*
   * HTTPServer.validateHTTPRequest
   * Validates the initial HTTP request
   */

  // HTTP versions unsupported
  if(request.httpVersion === "0.9" || request.httpVersion === "1.0") {
    return CONST.HTTP.HTTP_VERSION_NOT_SUPPORTED;
  }

  if(request.method !== "GET") {
    return CONST.HTTP.METHOD_NOT_ALLOWED;
  }

  let url = this.parseURL(request);

  // Only root node
  if(url === null || url.pathname !== "/") {
    return CONST.HTTP.NOT_FOUND;
  }

  return null;

}

HTTPServer.prototype.getPayload = function(searchParams) {

  /*
   * HTTPServer.getPayload
   * Safely returns the payload of the (authenticated) token
   */

  try {
    return this.tokenService.authenticate(searchParams.get("token"));
  } catch(error) {
    return null;
  }

}

HTTPServer.prototype.handleUpgrade = function(request, socket, head) {

  /*
   * HTTPServer.handleUpgrade
   * Handles upgrading of the websocket and checks the token from the login server. Only valid tokens are upgraded.
   */

  // Validation of request
  let status = this.validateHTTPRequest(request);

  if(status !== null) {
    return this.generateRawHTTPResponse(socket, status);
  }

  let url = this.parseURL(request);

  if(url === null) {
    return this.generateRawHTTPResponse(socket, CONST.HTTP.BAD_REQUEST);
  }

  // The login token must be present
  if(!url.searchParams.get("token")) {
    return this.generateRawHTTPResponse(socket, CONST.HTTP.BAD_REQUEST);
  }

  // Authenticate the token
  let payload = this.getPayload(url.searchParams);

  // Token was not valid or belongs to another game world: destroy the connection manually
  if(payload === null || payload.worldId !== CONFIG.SERVER.WORLD_ID) {
    return this.generateRawHTTPResponse(socket, CONST.HTTP.UNAUTHORIZED);
  }

  // Protocol must match
  if(request.headers["sec-websocket-protocol"] !== String(CONST.PROTOCOL.VERSION)) {
    return this.websocketServer.rejectProtocol(request, socket, head);
  }

  // Upgrade the HTTP request to the websocket server
  this.websocketServer.upgrade(request, socket, head, payload);

}

HTTPServer.prototype.handleConnection = function(socket) {

  /*
   * HTTPServer.handleConnection
   * Handles an incoming TCP connection and socket
   */

  // Assign a unique identifier for tracking it
  socket.id = this.socketIdentifier++;

  console.log(`Connected TCP socket with identifier ${socket.id} from ${socket.remoteAddress}.`);

  // Socket handler
  socket.on("close", this.handleSocketClose.bind(this, socket));

}

HTTPServer.prototype.generateRawHTTPResponse = function(socket, status) {

  /*
   * HTTPServer.generateRawHTTPResponse
   * Generates a raw HTTP response by hand because these are all answered before the socket becomes a websocket
   */

  console.log(`Ending socket request with identifier ${socket.id} with status code ${status}.`);

  // End the socket
  socket.end(`HTTP/1.1 ${status} ${http.STATUS_CODES[status]}\r\nConnection: close\r\n\r\n`);

}

HTTPServer.prototype.handleClientError = function(error, socket) {

  /*
   * HTTPServer.handleClientError
   * Handles client protocol error by sending 400 
   */

  return this.generateRawHTTPResponse(socket, CONST.HTTP.BAD_REQUEST);

}

HTTPServer.prototype.handleSocketClose = function(socket) {

  /*
   * HTTPServer.handleSocketClose
   * Handles closing even of the socket
   */

  console.log(`Disconnected TCP socket with identifier ${socket.id}.`);

}

HTTPServer.prototype.handleTimeout = function(socket) {

  /*
   * HTTPServer.handleTimeout
   * Handles a socket timeout before the HTTP request
   */

  return this.generateRawHTTPResponse(socket, CONST.HTTP.REQUEST_TIMEOUT);

}

HTTPServer.prototype.handleError = function(error) {

  /*
   * HTTPServer.handleError
   * Handles a server error when launching
   */

  // Exit
  console.log(`Could not start the HTTP server: ${error.code}`);
  process.exit(1);

}

HTTPServer.prototype.handleListening = function() {

  /*
   * HTTPServer.handleListening
   * Callback fired when server is listening for incoming connections
   */

  // We are listening for connections
  this.serverStatus = STATUS.OPEN;

  console.log(`The HTTP gameserver is listening for connections on ${this.host}:${this.port}.`);

}

HTTPServer.prototype.handleClose = function() {

  /*
   * HTTPServer.handleClose
   * Callback fired when the server is closed
   */

  this.serverStatus = STATUS.CLOSED;

  console.log("The HTTP Server stopped listening for connections.");

}

export { HTTPServer };
