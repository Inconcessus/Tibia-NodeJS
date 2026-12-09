import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "venore",
    {
      "port": "Venore",
      "fare": 60,
      "postmanDiscount": true,
      "destination": WAYPOINTS.BOAT_VENORE,
      "premium": false,
    }
  ],
  [
    "ankrahmun",
    {
      "port": "Ankrahmun",
      "fare": 100,
      "postmanDiscount": true,
      "destination": WAYPOINTS.BOAT_ANKRAHMUN,
      "premium": false,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Petros's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {
  return `Do you want to get to ${travelOffer.port} for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Maybe later.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Here we go!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, ${player.getName()}. I can take you to Venore or Ankrahmun if you like.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye!");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;

    if(LINE_PASSAGES.serves(input)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, input);
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Petros.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I take along people to Venore and Ankrahmun.");
      continue;
    }
    if(this.matches(input, "ship")) {
      this.say("My boat is ready to bring you to Venore or Ankrahmun.");
      continue;
    }
    if(this.matches(input, "boat")) {
      this.say("My boat is ready to bring you to Venore or Ankrahmun.");
      continue;
    }
    if(this.matches(input, "passage")) {
      this.say("My boat is ready to bring you to Venore or Ankrahmun.");
      continue;
    }
    if(this.matches(input, "ghost")) {
      this.say("Oh, I don't believe in ghosts.");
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
