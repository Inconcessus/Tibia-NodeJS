import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

// Every port he sails to, with the ordinary fare and the one the Postmasters Guild negotiated
const LINE_PASSAGES = new TravelRoutes(new Map([
  [ "darashia", { "port": "Darashia", "fare": 100, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_DARASHIA } ],
  [ "edron", { "port": "Edron", "fare": 160, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_EDRON } ],
  [ "venore", { "port": "Venore", "fare": 150, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_VENORE } ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Captain Sinbeard of the Royal Tibia Line
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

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

    if(LINE_PASSAGES.serves(input)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, input);
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("I am known all over the world as Captain Sinbeard.");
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
      this.say("My ship is the fastest in the whole world.");
      continue;
    }
    if(this.matches(input, "line")) {
      this.say("My ship is the fastest in the whole world.");
      continue;
    }
    if(this.matches(input, "company")) {
      this.say("My ship is the fastest in the whole world.");
      continue;
    }
    if(this.matches(input, "route")) {
      this.say("Where do you want to go? To Darashia, Venore or Edron?");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("My ship is the fastest in the whole world.");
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
      this.say("Where do you want to go? To Darashia, Venore or Edron?");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I'm sorry but my ship does not currently service that port.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please ${player.getName()}. You're next in line.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
