const Route = function(method, handler) {

  /*
   * Class Route
   * One endpoint of the login server: the verb that reaches it and the handler that answers it
   */

  this.method = method;
  this.handler = handler;

}

Route.prototype.accepts = function(method) {

  /*
   * Route.accepts
   * Returns true when the request verb is the one this endpoint serves
   */

  return this.method === method;

}

Route.prototype.expectsBody = function() {

  /*
   * Route.expectsBody
   * Returns true when the endpoint is answered from a request body instead of the path alone
   */

  return this.method === "POST";

}

Route.prototype.verify = function(body, request, tokenService) {

  /*
   * Route.verify
   * A public endpoint accepts the body from anyone: only a signed route asks who sent it
   */

  return true;

}

Route.prototype.authorizes = function(options, request) {

  /*
   * Route.authorizes
   * A public endpoint accepts the claims of any body
   */

  return true;

}

Route.prototype.execute = function(scope, ...parameters) {

  /*
   * Route.execute
   * Calls the handler that answers this endpoint against the server that owns it
   */

  return this.handler.apply(scope, parameters);

}

export { Route };
