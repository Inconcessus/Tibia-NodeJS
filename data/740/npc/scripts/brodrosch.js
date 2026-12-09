import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { PASSAGE, POSTMAN } from "#data/player-storage/quests/postman.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "cormaya",
    {
      "port": "Cormaya",
      "fare": 160,
      "postmanDiscount": true,
      "destination": WAYPOINTS.STEAM_CORMAYA,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Brodrosch's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {
  return `So you want to go to ${travelOffer.port}? ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Then stay here.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Full steam ahead!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, ${player.getName()}! May Earth protect you, even whilst sailing!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Earth under your feet ... it's still better than lava.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "work")) {
      this.say("Look at my blackened beard? I'm the steamship captain!");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Brodrosch Steamtrousers, son of the machine, of the Molten Rock.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia? Just don't ask.");
      continue;
    }
    if(this.matches(input, "ship") || this.matches(input, "steamship")) {
      this.say("This is a great ship. Ha! It works without wind but with fire, and it travels not on the ocean but beneath the earth!");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("Of course, I am the captain. But I am also a technomancer.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("Being a technomancer is a privilege few dwarfs have. We form earth and fire through powerful technology into tools. Also, we are great inventors.");
      continue;
    }
    if(this.matches(input, "inventors") || this.matches(input, "inventions")) {
      this.say("Yes. There could have been thousands of our inventions, if they wouldn't explode all the time...");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy")) {
      this.say("This is not a shop, damn it!");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "ab", "dendriel") || this.matches(input, "carlin") || this.matches(input, "venore") || this.matches(input, "senja") || this.matches(input, "folda") || this.matches(input, "vega") || this.matches(input, "ice", "islands") || this.matches(input, "darashia") || this.matches(input, "darama")) {
      this.say("This is a steamship that travels only subterreneanly. No way to get on that risky ocean. Kazordoon - Cormaya only.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("Hey, we ARE at Kazordoon! Must be the cavemadness...");
      continue;
    }
    if(this.matches(input, "beer")) {
      this.say("Sometimes being drunk means seeing two rivers. I survive by steering right between them.");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("Deep inside, we're all dwarfs.");
      continue;
    }
    if(this.matches(input, "gurbasch")) {
      this.say("Ah, my brother in Cormaya. He can take you back.");
      continue;
    }

    let destination = this.matches(input, "passage") ? "cormaya" : input;

    if(LINE_PASSAGES.serves(destination)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, destination);

      if(destination === "cormaya" && POSTMAN.isAwaitingPassage(context.player, PASSAGE.BRODROSCH_TO_CORMAYA)) {
        return this.postmanPassageState;
      }

      return this.travelState;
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
    POSTMAN.completePassage(context.player, PASSAGE.BRODROSCH_TO_CORMAYA);
  }

  return nextState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Shut up and wait like the rest, jawoll!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Yeah, yeah, walk, it's cheaper.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Yeah, yeah, walk, it's cheaper.");
}

export { NPCScript };
