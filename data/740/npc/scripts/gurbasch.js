import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "kazordoon",
    {
      "port": "Kazordoon",
      "fare": 160,
      "postmanDiscount": true,
      "destination": WAYPOINTS.STEAM_KAZORDOON,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gurbasch's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {
  return `Do you want to go to ${travelOffer.port}? And try the beer there? ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Then stay here.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Full steam ahead!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Until next time.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;
    let destination = this.matches(input, "passage") ? "kazordoon" : input;

    if(LINE_PASSAGES.serves(destination)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, destination);
      return this.travelState;
    }

    if(this.matches(input, "fare", "thee", "well")) {
      this.say("Thou art truly in possession of fine manners. Blessings upon you!");
      gameServer.world.sendMagicEffect(context.player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Gurbasch Firejuggler, son of the machine, of the Molten Rock.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("As should be quite obvious, I am operating a steamship.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "senja")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "folda")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "work")) {
      this.say("As should be quite obvious, I am operating a steamship.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia? Just don't ask.");
      continue;
    }
    if(this.matches(input, "ship") || this.matches(input, "steamship")) {
      this.say("It is indeed something we dwarfs may be proud of: a ship operating by steam power.");
      continue;
    }
    if(this.matches(input, "captain")) {
      this.say("Captain");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("A technomancer wields power over incredible machines, as his knowledge is his magic.");
      continue;
    }
    if(this.matches(input, "inventors") || this.matches(input, "inventions")) {
      this.say("You know, elves may be intelligent, but they are too lazy to invent. Really.");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy")) {
      this.say("I am not a vendor.");
      continue;
    }
    if(this.matches(input, "vega") || this.matches(input, "ice", "islands") || this.matches(input, "darashia") || this.matches(input, "darama")) {
      this.say("How do you expect me to go there? Fly? Hm, wait... no, sorry.");
      continue;
    }
    if(this.matches(input, "cormaya")) {
      this.say("Hey, we ARE at Cormaya! Must be the cavemadness...");
      continue;
    }
    if(this.matches(input, "beer")) {
      this.say("Ah, you got some? Nah, beer only tastes fine in Kazordoon. If you have brought it from there, it tastes foul now, I guess.");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("We are an old and proud race, although we posess the best inventions.");
      continue;
    }
    if(this.matches(input, "brodrosch")) {
      this.say("He is my brother working the Kazordoon steamship.");
      continue;
    }
    if(this.matches(input, "elves") || this.matches(input, "elf")) {
      this.say("Have one elf onboard a ship, and you are doomed.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Don't hurry.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("No patience, these brats!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("No patience, these brats!");
}

export { NPCScript };
