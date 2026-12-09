import CONST from "#const/constants.json" with { "type": "json" };

const JSONResponse = function(response) {

  /*
   * Class JSONResponse
   * The response to an incoming request: every endpoint of the login server answers in JSON
   */

  this.response = response;

}

JSONResponse.prototype.hasAnswered = function() {

  /*
   * JSONResponse.hasAnswered
   * Returns true once the request was answered: a request is only ever answered one time
   */

  return this.response.headersSent;

}

JSONResponse.prototype.acceptPreflight = function() {

  /*
   * JSONResponse.acceptPreflight
   * Pre-flight requests carry no body and expect an empty success
   */

  return this.response.writeHead(CONST.HTTP.NO_CONTENT).end();

}

JSONResponse.prototype.json = function(status, payload) {

  /*
   * JSONResponse.json
   * Ends the request with a status code and a JSON-encoded body
   */

  let headers = new Object({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });

  this.response.writeHead(status, headers);

  return this.response.end(JSON.stringify(payload));

}

export { JSONResponse };
