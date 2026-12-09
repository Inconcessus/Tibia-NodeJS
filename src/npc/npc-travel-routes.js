import { POSTMAN } from "#data/player-storage/quests/postman.js";

const Route = function({ port, fare, destination, level = 0, premium = true, blockedByCombat = true, postmanDiscount = false }) {

  /*
   * Class Route
   * One configured destination served by a TravelRoutes collection
   */

  this.port = port;
  this.fare = fare;
  this.destination = destination;
  this.level = level;
  this.premium = premium;
  this.blockedByCombat = blockedByCombat;
  this.postmanDiscount = postmanDiscount;

}

Route.prototype.getOffer = function(player) {

  /*
   * Route.getOffer
   * Returns a fresh route with the fare for this visitor
   */

  let offer = new Route(this);

  // Apply discount
  if(offer.postmanDiscount) {
    offer.fare = POSTMAN.getFareDiscount(player, offer.fare);
  }

  return offer;

}

const TravelRoutes = function(passages) {

  /*
   * Class TravelRoutes
   * Builds travel offers for the destinations served by a ship, ferry, steamship, or carpet
   */

  this.passages = new Map();

  for(let [ destination, passage ] of passages) {
    this.passages.set(destination, new Route(passage));
  }

}

TravelRoutes.prototype.serves = function(destination) {

  /*
   * TravelRoutes.serves
   * Returns true when this captain sails to the port that was named
   */

  return this.passages.has(destination);

}

TravelRoutes.prototype.getOffer = function(player, destination) {

  /*
   * TravelRoutes.getOffer
   * The passage as travelState wants it, or null when this captain does not sail there
   */

  // Does not sail
  if(!this.serves(destination)) {
    return null;
  }

  return this.passages.get(destination).getOffer(player);

}

export { Route, TravelRoutes };
