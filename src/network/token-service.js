import { timingSafeEqual, createHmac } from "node:crypto";

const TokenService = function(secrets) {

  /*
   * Class TokenService
   * Signs and verifies the HMAC messages exchanged between the login / gameservers
   */

  this.secrets = new Map(secrets);

}

TokenService.prototype.getSecret = function(worldId) {

  /*
   * TokenService.getSecret
   * Returns the secret shared with a world, or null when none is held
   */

  if(!this.secrets.has(worldId)) {
    return null;
  }

  return this.secrets.get(worldId);

}

TokenService.prototype.digest = function(worldId, message) {

  /*
   * TokenService.digest
   * Signs a message with the secret of a world
   */

  // Match it to the world secret
  let { secret, algorithm } = this.getSecret(worldId);

  if(secret === null) {
    return null;
  }

  return createHmac(algorithm, secret).update(message).digest("base64");

}

TokenService.prototype.matches = function(provided, computed) {

  /*
   * TokenService.matches
   * Compares a claimed signature against the expected one in constant time
   */

  if(typeof provided !== "string" || computed === null) {
    return false;
  }

  let claimed = Buffer.from(provided);
  let expected = Buffer.from(computed);

  // Otherwise timingSafeEqual throws
  if(claimed.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(claimed, expected);

}

TokenService.prototype.sign = function(payload) {

  /*
   * TokenService.sign
   * Signs the claims and returns the token the client carries to the game server
   */

  let hmac = this.digest(payload.worldId, this.designMessage(payload));

  // No secret is shared with this world
  if(hmac === null) {
    return null;
  }

  let signed = Object.assign({}, payload, { hmac });

  return Buffer.from(JSON.stringify(signed)).toString("base64");

}

TokenService.prototype.signBody = function(worldId, body) {

  /*
   * TokenService.signBody
   * Signs the exact bytes that are sent, so nothing depends on reserializing what was parsed
   */

  return this.digest(worldId, body);

}

TokenService.prototype.verifyBody = function(worldId, body, signature) {

  /*
   * TokenService.verifyBody
   * Returns true when the signature was made over these exact bytes with the secret of the world
   */

  return this.matches(signature, this.digest(worldId, body));

}

TokenService.prototype.authenticate = function(token) {

  /*
   * TokenService.authenticate
   * Authenticates a client request with a token
   */

  // Get the payload from the request
  let payload = this.parseToken(token);

  // Could not parse payload
  if(payload === null) {
    return null;
  }

  // Could not verify token: it was tampered with or not signed by our login server with the secret of this world
  if(!this.verifyLoginToken(payload)) {
    return null;
  }

  // The token is valid but has expired
  if(payload.expire <= Date.now()) {
    return null;
  }

  // Token was verified successfully
  return payload;

}

TokenService.prototype.parseToken = function(token) {

  /*
   * TokenService.parseToken
   * Attempt to parse the HMAC token to JSON
   */

  // Wrap token extraction in a try/catch
  try {
    return JSON.parse(Buffer.from(token, "base64").toString());
  } catch(exception) {
    return null;
  }

}

TokenService.prototype.designMessage = function(payload) {

  /*
   * TokenService.designMessage
   * Designs the HMAC message: signs the entire payload (minus the signature itself)
   */

  let { hmac, ...signed } = payload;

  return JSON.stringify(signed);

}

TokenService.prototype.verifyLoginToken = function(payload) {

  /*
   * TokenService.verifyLoginToken
   * Verifies the passed HMAC token and check that it was signed for the world it claims
   */

  // Validate the object
  if(payload === null || typeof payload !== "object") {
    return false;
  }

  let digest = this.digest(payload.worldId, this.designMessage(payload));

  return this.matches(payload.hmac, digest); 

}

TokenService.readSecret = function(key, file) {

  /*
   * TokenService.readSecret
   * Reads a signing secret from the environment and refuses missing, short or default values
   */

  // The environment supplies the signing secret on a deployment; the configured secret is the development default
  let secret = process.env[key];

  if(secret === undefined) {
    throw(`Refusing to start because the realm secret is unset in the environmental file (${file})`);
  }

  if(secret.length < 64) {
    throw(`Refusing to start because the realm secret in the environmental file (${file}) is not long enough.`);
  }

  if(secret === "0000000000000000000000000000000000000000000000000000000000000000") {
    throw(`Refusing to start because the realm secret in the environmental file (${file}) is the default secret.`);
  }

  return secret;

}

TokenService.fromServerConfig = function({ SERVER, HMAC }) {

  /*
   * TokenService.fromServerConfig
   * Returns a token service for a gameserver configuration
   */

  let secret = TokenService.readSecret("GAMESERVER_HMAC_SECRET", ".env.gameserver.sample");

  // World --> secret and algorithm
  return new TokenService([[ SERVER.WORLD_ID, { "secret": secret, "algorithm": HMAC.ALGORITHM } ]]);

}

TokenService.fromLoginConfig = function(realms) {

  /*
   * TokenService.fromLoginConfig
   * Returns a token service holding the secret each realm signs with, keyed by identifier
   */

  let secrets = new Array();

  // The secret of each realm lives in a per-realm environment variable
  for(let realm of realms) {
    let secret = TokenService.readSecret(`REALM_SECRET_${realm.name.toUpperCase()}`, ".env.login.sample");
    secrets.push([ realm.id, { "secret": secret, "algorithm": realm.algorithm } ]);
  }

  return new TokenService(secrets);

}

export { TokenService };
