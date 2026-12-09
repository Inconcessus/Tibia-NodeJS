import { Route } from "./route.js";

const SignedRoute = function(method, handler) {

  /*
   * Class SignedRoute
   * An endpoint that only the holder of a world secret may reach
   */

  Route.call(this, method, handler);

}

SignedRoute.prototype = Object.create(Route.prototype);
SignedRoute.prototype.constructor = SignedRoute;

SignedRoute.prototype.getWorldId = function(request) {

  /*
   * SignedRoute.getWorldId
   * Returns the world that claims to have sent the request: it selects which secret must have signed it
   */

  let header = request.headers["x-world-id"];

  if(typeof header !== "string" || header.length === 0) {
    return null;
  }

  let worldId = Number(header);

  if(!Number.isInteger(worldId)) {
    return null;
  }

  return worldId;

}

SignedRoute.prototype.verify = function(body, request, tokenService) {

  /*
   * SignedRoute.verify
   * Authenticates the bytes as they arrived, before anything parses them
   */

  let worldId = this.getWorldId(request);

  if(worldId === null) {
    return false;
  }

  return tokenService.verifyBody(worldId, body, request.headers["x-signature"]);

}

SignedRoute.prototype.authorizes = function(options, request) {

  /*
   * SignedRoute.authorizes
   * The body may only speak for the world that signed it
   */

  return options.worldId === this.getWorldId(request);

}

export { SignedRoute };
