import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { ISLE_OF_KINGS, PASSAGE } from "#data/player-storage/quests/isle-of-kings.js";

const ROUTES = new TravelRoutes(new Map([
  [ "continent", {
    "port": "Continent",
    "destination": WAYPOINTS.BOAT_KINGS_CONTINENT,
    "fare": 20,
    "level": 0,
    "premium": false,
    "blockedByCombat": true,
  } ],
  [ "tibia", {
    "port": "Tibia",
    "destination": WAYPOINTS.BOAT_KINGS_CONTINENT,
    "fare": 20,
    "level": 0,
    "premium": false,
    "blockedByCombat": true,
  } ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Captain Jack's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(ISLE_OF_KINGS.getPassage(player) === PASSAGE.FRIEND) {
    return `Friends of Dalbrect are my friends too! So you are looking for a passage to the continent for ${travelOffer.fare} gold?`;
  }

  if(travelOffer.port === "Tibia") {
    return `Tibia is the main continent. Do you want a passage to the continent for ${travelOffer.fare} gold?`;
  }

  return `Do you want a passage to the continent for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Well, I'll be here if you change your mind.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Have a nice trip!";
}

NPCScript.prototype.onFocus = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    this.say("By the gods! You must be that intruder the good brothers were talking about! Begone!");
    return null;
  }

  this.say("Ahoy, matey. You are lucky to catch me here. I was preparing to set sail.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. You are welcome.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "continent") || this.matches(input, "tibia")) {
      if(!ISLE_OF_KINGS.hasPassage(context.player)) {
        this.say(this.matches(input, "continent")
          ? "Without the abbots permission I won't take sail you anywhere! Go and ask him for a passage first."
          : "Without the abbots permission I won't take you anywhere! Go and ask him for a passage first.");
        continue;
      }

      let destination = this.matches(input, "tibia") ? "tibia" : "continent";
      let travelOffer = ROUTES.getOffer(context.player, destination);

      context.travelOffer = travelOffer;
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("I'm m ol' Captain Jack.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I work as a kind of ferryman. I transport wares and travellers for the monks.");
      continue;
    }
    if(this.matches(input, "sail")) {
      this.say("I work as a kind of ferryman. I transport wares and travellers for the monks.");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("I work as a kind of ferryman. I transport wares and travellers for the monks.");
      continue;
    }
    if(this.matches(input, "ship")) {
      this.say("All right she's small. But she's a real beauty, don't you think?");
      continue;
    }
    if(this.matches(input, "ferry")) {
      this.say("All right she's small. But she's a real beauty, don't you think?");
      continue;
    }
    if(this.matches(input, "wares")) {
      this.say("They always need provisions from the cities, and they sell their wine there.");
      continue;
    }
    if(this.matches(input, "traveller")) {
      this.say("Sometimes pilgrims come to this place. And now and then a monk leaves the monastery for some time.");
      continue;
    }
    if(this.matches(input, "trip")) {
      this.say("Where do you want to go today?");
      continue;
    }
    if(this.matches(input, "passage")) {
      this.say("If you have the abbot's permission, I can take you to the home of a local fisherman on the continent Tibia. We can't sail to Carlin though.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("For some obscure political reason the monks never sail to Carlin or Thais directly.");
      continue;
    }
    if(this.matches(input, "island")) {
      this.say("This is the isle of the kings. All the great Tibian leaders have found their final rest here under the monastery.");
      continue;
    }
    if(this.matches(input, "monastery")) {
      this.say("The white raven monastery is a place of wisdom and contemplation, or so the monks say. Sounds like a pretty boring place to me! HAR HAR!");
      continue;
    }
    if(this.matches(input, "monk")) {
      this.say("The order of the white raven.");
      continue;
    }
    if(this.matches(input, "white", "raven")) {
      this.say("I prefer parrots. And monkeys! And snakes! HAR! HAR!");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    this.say("By the gods! You must be that intruder the good brothers were talking about! Begone!");
    return;
  }

  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
