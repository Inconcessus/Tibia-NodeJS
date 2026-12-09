import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { PASSAGE, POSTMAN } from "#data/player-storage/quests/postman.js";

// Every port he sails to, with the ordinary fare and the one the Postmasters Guild negotiated
const LINE_PASSAGES = new TravelRoutes(new Map([
  [ "thais", { "port": "Thais", "fare": 160, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_THAIS } ],
  [ "carlin", { "port": "Carlin", "fare": 110, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_CARLIN } ],
  [ "ab'dendriel", { "port": "Ab'Dendriel", "fare": 70, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_ABDENDRIEL } ],
  [ "cormaya", { "port": "Cormaya", "fare": 20, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_CORMAYA } ],
  [ "venore", { "port": "Venore", "fare": 40, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_VENORE } ],
  [ "ankrahmun", { "port": "Ankrahmun", "fare": 160, "postmanDiscount": true, "destination": WAYPOINTS.BOAT_ANKRAHMUN } ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Captain Seahorse of the Royal Tibia Line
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

      if(this.matches(input, "venore") && POSTMAN.isAwaitingPassage(context.player, PASSAGE.SEAHORSE_TO_VENORE)) {
        return this.postmanPassageState;
      }

      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Captain Seahorse from the Royal Tibia Line.");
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
      this.say("Where do you want to go? To Thais, Carlin, Ab'Dendriel, Venore, Ankrahmun or the isle Cormaya?");
      continue;
    }
    if(this.matches(input, "ice") || this.matches(input, "senja") || this.matches(input, "folda") || this.matches(input, "vega")) {
      this.say("I'm sorry, but we don't serve the routes to the Ice Islands.");
      continue;
    }
    if(this.matches(input, "darashia") || this.matches(input, "darama")) {
      this.say("I'm not sailing there. This route is afflicted by a ghost ship! However I've heard that Captain Fearless from Venore sails there.");
      continue;
    }
    if(this.matches(input, "ghost")) {
      this.say("Many people who sailed to Darashia never returned because they were attacked by a ghostship! I'll never sail there!");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("This is Edron. Where do you want to go?");
      continue;
    }

  }

}

NPCScript.prototype.postmanPassageState = function*(context) {

  /*
   * NPCScript.postmanPassageState
   * The inspection counts this route only once the passenger actually arrived
   */

  let nextState = yield* this.travelState(context);

  if(context.player.getPosition().equals(context.travelOffer.destination)) {
    POSTMAN.completePassage(context.player, PASSAGE.SEAHORSE_TO_VENORE);
  }

  return nextState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please ${player.getName()}. You're next in line.`);
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
