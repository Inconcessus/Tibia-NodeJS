const LoginSystem = function(networkSystem) {

  /*  
   * Class LoginSystem
   * Wrapper to interact with the login server
   */ 

  this.networkSystem = networkSystem;

}

LoginSystem.prototype.getConnectionSettings = function(path) {

  /*
   * LoginSystem.getConnectionSettings
   * Builds a login endpoint URL. The login server is reached through nginx at the login subdomain
   * of whatever host serves the client, so the page's own origin decides the scheme and base host
   */

  return `${location.protocol}//login.${location.host}/${path}`;

}

LoginSystem.prototype.createAccount = async function(options) {

  /*
   * LoginSystem.createAccount
   * Connects to the server websocket at the remote host and port
   */

  gameClient.interface.modalManager.open("floater-connecting", "Creating account..");

  // Make a post request
  let response = await this.getResponse("account", options);

  if(response === null) {
    return;
  }

  let json = await this.parseJSON(response);

  if(json === null) {
    return;
  }

  // The server answers with the name it stored, which is lowercased
  gameClient.interface.modalManager.open("floater-connecting", `The account ${json.name} has been created. Please log in to create a character.`);

  // Prefill the login form with the freshly created account name
  gameClient.interface.loginInterface.setAccountName(json.name);

}

LoginSystem.prototype.getAccount = async function(options) {

  /*
   * LoginSystem.getAccount
   * Contacts the login server for the character list
   */

  gameClient.interface.modalManager.open("floater-connecting", "Loading Characters..");

  let response = await this.getResponse("login", options);

  if(response === null) {
    return;
  }

  let json = await this.parseJSON(response);

  if(json === null) {
    return;
  }

  gameClient.interface.modalManager.open("character-modal", json);

}

LoginSystem.prototype.makeRequest = async function(path, body = null, method = "POST") {

  /*
   * LoginSystem.makeRequest
   * Makes an HTTP request to the login server
   */

  let url = this.getConnectionSettings(path);

  let requestOptions = new Object({ "method": method });

  // GET requests do not carry a JSON body or content-type header
  if(body !== null) {
    requestOptions.headers = { "Content-Type": "application/json" };
    requestOptions.body = JSON.stringify(body);
  }

  return fetch(url, requestOptions);

}

LoginSystem.prototype.getResponse = async function(path, body = null, method = "POST") {

  /*
   * LoginSystem.getResponse
   * Makes a request and handles transport and HTTP errors. The login server
   * explains every failure it answers with, so the client never has to keep its
   * own table of what a status means on a particular endpoint
   */

  let response;

  try {
    response = await this.makeRequest(path, body, method);
  } catch(error) {
    console.error(error);
    gameClient.interface.modalManager.open("floater-connecting", "Could not connect to the login server.");
    return null;
  }

  // 200
  if(response.ok) {
    return response;
  }

  gameClient.interface.modalManager.open("floater-connecting", await this.getErrorMessage(response));

  return null;

}

LoginSystem.prototype.getErrorMessage = async function(response) {

  /*
   * LoginSystem.getErrorMessage
   * Returns the explanation the login server sent with a failed response. A
   * failure that did not come from the login server itself (a proxy, a gateway)
   * carries no explanation: fall back to naming the status
   */

  try {

    let json = await response.json();

    if(typeof json.message === "string") {
      return json.message;
    }

  } catch(error) {
    console.error(error);
  }

  return `The login server returned an unexpected response (${response.status}).`;

}

LoginSystem.prototype.getRealms = async function() {

  /*
   * LoginSystem.getRealms
   * Gets the realms available for character creation from the login server
   */

  gameClient.interface.modalManager.open("floater-connecting", "Loading Realms..");

  let response = await this.getResponse("api", null, "GET");

  if(response === null) {
    return null;
  }

  let json = await this.parseJSON(response);

  if(json === null) {
    return null;
  }

  if(!Array.isArray(json.realms)) {
    gameClient.interface.modalManager.open("floater-connecting", "The login server returned an invalid realm list.");
    return null;
  }

  return json;

}

LoginSystem.prototype.parseJSON = async function(response) {

  /*
   * LoginSystem.parseJSON
   * Safely parses a JSON response from the login server
   */

  try {
    return await response.json();
  } catch(error) {
    console.error(error);
    gameClient.interface.modalManager.open("floater-connecting", "The login server returned an invalid response.");
    return null;
  }

}

LoginSystem.prototype.createCharacter = async function(options) {

  /*
   * LoginSystem.createCharacter
   * Creates a new character through the login system
   */

  let body = new Object({
    "account": options.account,
    "password": options.password,
    "name": options.name,
    "sex": options.sex,
    "world": options.world
  });

  let response = await this.getResponse("character", body);

  if(response === null) {
    return;
  }

  let json = await this.parseJSON(response);

  if(json === null) {
    return;
  }

  // The server answers with the name it stored, which is the capitalized one
  return gameClient.interface.modalManager.open("floater-connecting", `The character ${json.name} has been created. Please log in again to start playing.`);

}

LoginSystem.prototype.connect = async function(body) {

  /*
   * LoginSystem.connect
   * Connects to the gameserver through the login server
   */

  // Name the destination world while the token is exchanged and the socket opens
  gameClient.interface.modalManager.open("floater-connecting", `Connecting to gameworld ${body.world}..`);

  // Let the message actually paint before the (often near-instant on a LAN)
  // handshake tears the login screen down: on iPad the enter-game tap is also
  // the fullscreen transition, which otherwise swallows its only paint
  await gameClient.interface.awaitRepaint();

  // Make a post request
  let response = await this.getResponse("token", body);

  if(response === null) {
    return;
  }

  // Convert server information response to JSON (contains token and host information)
  let json = await this.parseJSON(response);

  if(json === null) {
    return;
  }

  // Callback to the network system to connect the websocket
  this.networkSystem.connect(json);

}

export { LoginSystem };
