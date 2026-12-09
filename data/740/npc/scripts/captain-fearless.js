import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { WAYPOINTS } from "#data/world/waypoints.js";

// Every port he sails to, with the ordinary fare and the one the Postmasters Guild negotiated
const LINE_PASSAGES = new TravelRoutes(new Map([
  [ "thais", { "port": "Thais", "fare": 170, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_THAIS } ],
  [ "carlin", { "port": "Carlin", "fare": 130, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_CARLIN } ],
  [ "ab'dendriel", { "port": "Ab'Dendriel", "fare": 90, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_ABDENDRIEL } ],
  [ "edron", { "port": "Edron", "fare": 40, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_EDRON } ],
  [ "ankrahmun", { "port": "Ankrahmun", "fare": 150, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_ANKRAHMUN } ],
  [ "darashia", { "port": "Darashia", "fare": 60, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_DARASHIA } ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Captain Fearless of the Royal Tibia Line
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Darashia") {
    return "I warn you! This route is haunted by a ghostship. Do you really want to go there?";
  }

  return Travel.prototype.travelOffer.call(this, player, travelOffer);

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * He welcomes a lady and a gentleman aboard differently
   */

  if(player.getSex().isFemale()) {
    this.say(`Welcome on board, Madam ${player.getName()}.`);
    return;
  }

  this.say(`Welcome on board, Sir ${player.getName()}.`);

}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Recommend us, if you were satisfied with our service.");
}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * A port names a passage; everything else he answers is a keyword
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "darashia")) {
      return this.hauntedState;
    }

    if(LINE_PASSAGES.serves(input)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, input);
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Captain Fearless from the Royal Tibia Line.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the captain of this sailing-ship.");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("I am the captain of this sailing-ship.");
      continue;
    }
    if(this.matches(input, "ship")) {
      this.say("The Royal Tibia Line connects all seaside towns of Tibia.");
      continue;
    }
    if(this.matches(input, "line")) {
      this.say("The Royal Tibia Line connects all seaside towns of Tibia.");
      continue;
    }
    if(this.matches(input, "company")) {
      this.say("The Royal Tibia Line connects all seaside towns of Tibia.");
      continue;
    }
    if(this.matches(input, "route")) {
      this.say("The Royal Tibia Line connects all seaside towns of Tibia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The Royal Tibia Line connects all seaside towns of Tibia.");
      continue;
    }
    if(this.matches(input, "good")) {
      this.say("We can transport everything you want.");
      continue;
    }
    if(this.matches(input, "passenger")) {
      this.say("We would like to welcome you on board.");
      continue;
    }
    if(this.matches(input, "trip") || this.matches(input, "passage") || this.matches(input, "town") || this.matches(input, "destination") || this.matches(input, "sail") || this.matches(input, "go")) {
      this.say("Where do you want to go? To Thais, Carlin, Ab'Dendriel, Edron, Darashia or Ankrahmun?");
      continue;
    }
    if(this.matches(input, "ice") || this.matches(input, "senja") || this.matches(input, "folda") || this.matches(input, "vega")) {
      this.say("I'm sorry, but we don't serve the routes to the Ice Islands.");
      continue;
    }
    if(this.matches(input, "ghost")) {
      this.say("There's a legend of a ghostship cruising between Venore and Darashia. Many captains are afraid to sail this route. Hah, but not me!");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("This is Venore. Where do you want to go?");
      continue;
    }

  }

}

NPCScript.prototype.hauntedState = function*(context) {

  /*
   * NPCScript.hauntedState
   * Applies the haunted state about traveling to darashia / ghostship
   */

  let offer = LINE_PASSAGES.getOffer(context.player, "darashia");

  this.say(Travel.prototype.travelOffer.call(this, context.player, offer));

  if(!this.isConfirmation(yield)) {
    this.say(this.travelDecline(context.player, offer));
    return this.baseState;
  }

  // Overwrite with ghost ship destination
  if(Math.random() < 0.1) {
    offer.destination = WAYPOINTS.BOAT_GHOST_SHIP;
  }

  context.travelOffer = offer;
  return this.travelState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please ${player.getName()}. You're next in line`);
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
