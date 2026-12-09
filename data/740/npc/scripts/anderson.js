import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

const ROUTES = new TravelRoutes(new Map([
  [
    "folda",
    {
      "port": "Folda",
      "destination": WAYPOINTS.BOAT_FOLDA,
      "fare": 10,
      "level": 0,
      "premium": false,
      "blockedByCombat": true,
    }
  ],
  [
    "vega",
    {
      "port": "Vega",
      "destination": WAYPOINTS.BOAT_VEGA,
      "fare": 10,
      "level": 0,
      "premium": false,
      "blockedByCombat": true,
    }
  ],
  [
    "tibia",
    {
      "port": "Tibia",
      "destination": WAYPOINTS.BOAT_ICE_CONTINENT,
      "fare": 0,
      "level": 0,
      "premium": false,
      "blockedByCombat": true,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Anderson's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Tibia") {
    return "Do you want a free passage back to Tibia?";
  }

  return `Do you want a passage to ${travelOffer.port} for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "You shouldn't miss the experience.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Have a nice trip!";
}

NPCScript.prototype.onFocus = function(player) {
  let title = player.getSex().isFemale() ? "young lady" : "young man";
  this.say(`Ahoi, ${title} ${player.getName()} and welcome to the Nordic Tibia Ferries.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. You are welcome.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(ROUTES.serves(input)) {
      context.travelOffer = ROUTES.getOffer(context.player, input);
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Anderson from the Nordic Tibia Ferries.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("We are ferrymen. We transport goods and passengers to the Ice Islands.");
      continue;
    }
    if(this.matches(input, "senja")) {
      this.say("This island is Senja.");
      continue;
    }
    if(this.matches(input, "anderson") || this.matches(input, "svenson") || this.matches(input, "carlson") || this.matches(input, "nielson")) {
      this.say("The four of us are the captains of the Nordic Tibia Ferries.");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("We are ferrymen. We transport goods and passengers to the Ice Islands.");
      continue;
    }
    if(this.matches(input, "ship") || this.matches(input, "ferry") || this.matches(input, "ferries") || this.matches(input, "water")) {
      this.say("Our ferries are strong enough to stand the high waves of the Nordic Ocean.");
      continue;
    }
    if(this.matches(input, "good")) {
      this.say("We can transport everything you want.");
      continue;
    }
    if(this.matches(input, "passenger")) {
      this.say("We would like to welcome you on board our ferries.");
      continue;
    }
    if(this.matches(input, "round", "trip")) {
      this.say("The fee for the trip back to Tibia is included.");
      continue;
    }
    if(this.matches(input, "trip") || this.matches(input, "passage")) {
      this.say("Where do you want to go today? We serve the routes to Senja, Folda, and Vega, and back to Tibia.");
      continue;
    }
    if(this.matches(input, "island") || this.matches(input, "route")) {
      this.say("We serve the routes to Senja, Folda, and Vega, and back to Tibia.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
