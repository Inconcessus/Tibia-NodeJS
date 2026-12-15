import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config-login" with { "type": "json" };
import REALMS from "#realms" with { "type": "json" };
import http from "node:http";

import { LoginDatabase } from "../database/login-database.js";
import { LoginLogger } from "./login-logger.js";
import { TokenService } from "../network/token-service.js";
import { RequestValidator } from "./request-validator.js";
import { SQLITE_CONSTRAINT_UNIQUE } from "../database/sqlite-constants.js";
import { LoginRealms } from "./login-realms.js";
import { JSONResponse } from "./json-response.js";
import { RealmStatusHandler } from "./realm-status-handler.js";
import { Route } from "./route.js";
import { SignedRoute } from "./route-signed.js";

const LoginServer = function() {

  /*
   * Class LoginServer
   * Wrapper for the Forby HTML5 Open Tibia Login Server
   */

  // Save information
  this.host = CONFIG.SERVER.HOST;
  this.port = CONFIG.SERVER.PORT;

  // The character index manager
  this.sqliteDatabase = new LoginDatabase();

  // Handle to the periodic database backup, cleared on shutdown
  this.backupInterval = null;

  // Logs every request that is served
  this.logger = new LoginLogger();

  // The realms this login server serves
  this.realms = new LoginRealms(REALMS);

  // Signs the login tokens with the HMAC secret each realm holds
  this.tokenService = TokenService.fromLoginConfig(this.realms.getEnabled());

  // Validates the shape of incoming request payloads
  this.requestValidator = new RequestValidator(this.realms);

  // Collects what the realms report about themselves and serves it to the public
  this.realmStatusHandler = new RealmStatusHandler(this.realms);

  // Create the server and handler
  this.server = http.createServer(this.handleRequest.bind(this));
  this.server.on("listening", this.handleListening.bind(this));
  this.server.on("close", this.handleClose.bind(this));

  // Set timeouts
  this.server.headersTimeout = CONFIG.SERVER.HEADERS_TIMEOUT_MS;
  this.server.requestTimeout = CONFIG.SERVER.REQUEST_TIMEOUT_MS;

}

LoginServer.prototype.handleClose = function() {

  /*
   * LoginServer.handleClose
   * Callback fired when the HTTP server is closed
   */

  // Stop the periodic backup so its timer does not keep the process alive after shutdown
  clearInterval(this.backupInterval);

  this.sqliteDatabase.close();

}

LoginServer.prototype.handleListening = function() {

  /*
   * LoginServer.handleListening
   * Callback fired when the HTTP server is listening
   */

  console.log(`The login server is listening for connections on ${this.host}:${this.port}`);

}

LoginServer.prototype.initialize = function() {

  /*
   * LoginServer.initialize
   * Starts the HTTP server and listens for incoming connections
   */

  this.server.listen(this.port, this.host);

  // Periodically snapshot the account database: a failed backup must not crash the server
  this.backupInterval = setInterval(() => this.sqliteDatabase.backup().catch(console.error), 1000 * CONFIG.DATABASE.BACKUP_SECONDS);

}

LoginServer.prototype.getTokenPayload = function(queryObject, character, premium) {

  /*
   * LoginServer.getTokenPayload
   * Returns the claims the game server is told about the character
   */

  return new Object({
    "expire": (Date.now() + CONFIG.SERVER.TOKEN_VALID_MS),
    "sex": character.sex,
    "role": character.role,
    "id": queryObject.character,
    "name": character.name,
    "account": queryObject.account,
    "premium": premium,
    "worldId": character.world_id
  });

}

LoginServer.prototype.createCharacter = async function(queryObject, response) {

  /*
   * LoginServer.createCharacter
   * Creates the requested character
   */

  // Creation may be closed off entirely while login and token issuance stay open
  if(!CONFIG.SERVER.ALLOW_CREATION) {
    return response.json(CONST.HTTP.FORBIDDEN, { "message": "Character creation is disabled." });
  }

  // The request must carry valid character attributes and account credentials
  if(!this.requestValidator.isValidCreateCharacter(queryObject)) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The character details are invalid." });
  }

  // Authenticate the request
  let result = await this.authenticate(response, queryObject);

  if(result === null) {
    return;
  }

  // An account may only hold so many characters
  if(this.sqliteDatabase.countCharacters(result.id) >= CONFIG.SERVER.MAXIMUM_CHARACTERS) {
    return response.json(CONST.HTTP.UNPROCESSABLE_CONTENT, { "message": "This account already holds the maximum number of characters." });
  }

  let error = this.sqliteDatabase.createCharacter(result.id, queryObject);

  switch(error) {
    case null:
      return response.json(CONST.HTTP.CREATED, { "name": queryObject.name });
    case SQLITE_CONSTRAINT_UNIQUE:
      return response.json(CONST.HTTP.CONFLICT, { "message": "A character with this name already exists." });
    default:
      return response.json(CONST.HTTP.INTERNAL_SERVER_ERROR, { "message": "The login server experienced an internal error." });
  }

}

LoginServer.prototype.createAccount = async function(queryObject, response) {

  /*
   * LoginServer.createAccount
   * Makes a call to the account manager to create a new account if the request is valid
   */

  // Creation may be closed off entirely while login and token issuance stay open
  if(!CONFIG.SERVER.ALLOW_CREATION) {
    return response.json(CONST.HTTP.FORBIDDEN, { "message": "Account creation is disabled." });
  }

  // The request must carry an account and password
  if(!this.requestValidator.isValidCreateAccount(queryObject)) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The account name or password does not meet the requirements." });
  }

  let error = await this.sqliteDatabase.createAccount(queryObject);

  switch(error) {
    case null:
      return response.json(CONST.HTTP.CREATED, { "name": queryObject.account });
    case SQLITE_CONSTRAINT_UNIQUE:
      return response.json(CONST.HTTP.CONFLICT, { "message": "An account with this name already exists." });
    default:
      return response.json(CONST.HTTP.INTERNAL_SERVER_ERROR, { "message": "The login server experienced an internal error." });
  }

}

LoginServer.prototype.handleRequest = async function(request, serverResponse) {

  /*
   * LoginServer.handleRequest
   * Answers an incoming HTTP request, and answers for it when its handler could not
   */

  this.logger.log(request, serverResponse);

  // Every endpoint answers in JSON: the handlers are never handed the socket itself
  let response = new JSONResponse(serverResponse);

  // Nothing a request carries may take the login server down with it: an escaping error would
  // reject the promise nobody awaits, and an unhandled rejection ends the process
  try {
    await this.routeRequest(request, response);
  } catch(error) {

    console.error(error);

    // The handler may already have answered before it threw
    if(response.hasAnswered()) {
      return;
    }

    response.json(CONST.HTTP.INTERNAL_SERVER_ERROR, { "message": "The login server experienced an internal error." });

  }

}

LoginServer.prototype.getRoute = function(request) {

  /*
   * LoginServer.getRoute
   * Returns the requested route
   */

  try {

    let path = new URL(request.url, "https://0.0.0.0").pathname;

    if(!ROUTES.has(path)) {
      return null;
    }

    return ROUTES.get(path);

  } catch {
    return null;
  }

}

LoginServer.prototype.routeRequest = async function(request, response) {

  /*
   * LoginServer.routeRequest
   * Routes an incoming HTTP request to its handler after enforcing the method, body and signature
   */

  if(request.method === "OPTIONS") {
    return response.acceptPreflight();
  }

  // Get the route
  let route = this.getRoute(request);

  // The login server does not serve this path at all
  if(route === null) {
    return response.json(CONST.HTTP.NOT_FOUND, { "message": "The login server does not serve this endpoint." });
  }

  // Known path but the wrong verb was used
  if(!route.accepts(request.method)) {
    return response.json(CONST.HTTP.METHOD_NOT_ALLOWED, { "message": "The login server does not accept this method on this endpoint." });
  }

  // The GET routes take no body and are dispatched directly
  if(!route.expectsBody()) {
    return route.execute(this, response);
  }

  // A body larger than any endpoint could need is refused before a byte of it is read
  let body = await this.readRequestBody(request);

  // The client sent more than the maximum, or walked away halfway through
  if(body === null) {
    return this.refuseBody(request, response);
  }

  // Only the route knows whether these bytes have to be accounted for
  if(!route.verify(body, request, this.tokenService)) {
    return response.json(CONST.HTTP.UNAUTHORIZED, { "message": "The request signature is invalid." });
  }

  let options = this.parseJSONBody(body);

  if(options === null) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "The request body must be JSON." });
  }

  // Only for signed routes
  if(!route.authorizes(options, request)) {
    return response.json(CONST.HTTP.FORBIDDEN, { "message": "The request does not speak for the realm that signed it." });
  }

  return route.execute(this, options, response);

}

LoginServer.prototype.ingestStatus = function(payload, response) {

  /*
   * LoginServer.ingestStatus
   * Hands the status a realm reports about itself to the realm status handler
   */

  return this.realmStatusHandler.ingest(payload, response);

}

LoginServer.prototype.getAPI = function(response) {

  /*
   * LoginServer.getAPI
   * Serves the public view of every configured realm and who is online in it
   */

  return this.realmStatusHandler.getAPI(response);

}

LoginServer.prototype.readRequestBody = async function(request) {

  /*
   * LoginServer.readRequestBody
   * Collects the request body
   */

  let buffers = new Array();
  let length = 0;

  try {

    for await (let chunk of request) {

      length = length + chunk.length;

      if(length > CONFIG.SERVER.MAX_BODY_BYTES) {
        return null;
      }

      buffers.push(chunk);

    }

  } catch(error) {
    return null;
  }

  return Buffer.concat(buffers);

}

LoginServer.prototype.parseJSONBody = function(body) {

  /*
   * LoginServer.parseJSONBody
   * Parses the request body into the object of named fields every endpoint answers from
   */

  let parsed = null;

  try {
    parsed = JSON.parse(body);
  } catch(error) {
    return null;
  }

  // A bare literal is valid JSON but carries no named fields, and the validators write back onto
  // what they are handed: assigning to a primitive throws
  if(parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return null;
  }

  return parsed;

}

LoginServer.prototype.refuseBody = function(request, response) {

  /*
   * LoginServer.refuseBody
   * Refuses a body that is too large and closes the connection
   */

  // Respond and destroy to prevent draining
  response.json(CONST.HTTP.CONTENT_TOO_LARGE, { "message": "The request body is too large." });
  request.destroy();

}

LoginServer.prototype.authenticate = async function(response, { account, password }) {

  /*
   * LoginServer.authenticate
   * Authenticates the account behind a request
   */

  let result = await this.sqliteDatabase.authenticateAccount(account, password);

  // Wrong password or unknown account: both are unauthorized
  if(result === null) {
    response.json(CONST.HTTP.UNAUTHORIZED, { "message": "The account name or password is incorrect." });
    return null;
  }

  // A banned account cannot proceed even with valid credentials
  if(result.banned) {
    response.json(CONST.HTTP.FORBIDDEN, { "message": `Your account is banned until ${result.banned_until}.` });
    return null;
  }

  return result;

}

LoginServer.prototype.getCharacterList = async function(queryObject, response) {

  /*
   * LoginServer.getCharacters
   * Returns a list of available characters in the account
   */

  // The request must carry an account and password to authenticate
  if(!this.requestValidator.isValidLogin(queryObject)) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "A valid account name and password are required." });
  }

  let result = await this.authenticate(response, queryObject);

  if(result === null) {
    return;
  }

  let characters = this.resolveCharacterWorlds(this.sqliteDatabase.getCharactersByAccountId(result.id));

  // Premium is time gated: sqlite returns the computed flag as an integer (0/1)
  let premium = Boolean(result.premium);

  // The expiration timestamp is only meaningful while the account is premium
  let premiumUntil = premium ? result.premium_until : null;

  // Valid return a HMAC token to be verified by the GameServer
  return response.json(CONST.HTTP.OK, { characters, premium, premiumUntil });

}

LoginServer.prototype.resolveCharacterWorlds = function(characters) {

  /*
   * LoginServer.resolveCharacterWorlds
   * Maps the stored characters to the client shape, resolving each world and its health so the
   * character list can name a world that cannot be entered without asking for the public status
   */

  let resolved = new Array();

  for(let character of characters) {

    // The world no longer exists: do not show the character
    if(!this.realms.has(character.world_id)) {
      continue;
    }

    resolved.push(new Object({
      "id": character.id,
      "name": character.name,
      "world": this.realms.getName(character.world_id),
      "online": this.realmStatusHandler.isOnline(character.world_id)
    }));

  }

  return resolved;

}

LoginServer.prototype.getToken = async function(queryObject, response) {

  /*
   * LoginServer.getToken
   * Returns a signed token for the gameserver to verify
   */

  // The request must identify a character and carry account credentials
  if(!this.requestValidator.isValidToken(queryObject)) {
    return response.json(CONST.HTTP.BAD_REQUEST, { "message": "An account name and password are required." });
  }

  let result = await this.authenticate(response, queryObject);

  if(result === null) {
    return;
  }

  // Confirm character belongs to account
  let character = this.sqliteDatabase.getCharacterByAccountId(result.id, queryObject.character);

  if(character === null) {
    return response.json(CONST.HTTP.UNAUTHORIZED, { "message": "The account name or password is incorrect." });
  }

  // World no longer exists
  if(!this.realms.has(character.world_id)) {
    return response.json(CONST.HTTP.UNAUTHORIZED, { "message": "The account name or password is incorrect." });
  }

  let { name, subdomain } = this.realms.getConnection(character.world_id);

  // Premium is time gated: sqlite returns the computed flag as an integer (0/1)
  let token = this.tokenService.sign(this.getTokenPayload(queryObject, character, Boolean(result.premium)));

  // No secret is shared with this world
  if(token === null) {
    return response.json(CONST.HTTP.INTERNAL_SERVER_ERROR, { "message": "The login server cannot issue a token for this world." });
  }

  // Valid return a HMAC token to be verified by the GameServer. The client reaches the gameserver
  // through nginx at the realm subdomain, so only the label travels; the internal address stays here.
  return response.json(CONST.HTTP.OK, { token, name, subdomain });

}

// Served endpoints
const ROUTES = new Map([
  [ "/api",       new Route("GET", LoginServer.prototype.getAPI) ],
  [ "/status",    new SignedRoute("POST", LoginServer.prototype.ingestStatus) ],
  [ "/account",   new Route("POST", LoginServer.prototype.createAccount) ],
  [ "/login",     new Route("POST", LoginServer.prototype.getCharacterList) ],
  [ "/character", new Route("POST", LoginServer.prototype.createCharacter) ],
  [ "/token",     new Route("POST", LoginServer.prototype.getToken) ]
]);

export { LoginServer };
