import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "edron",
    {
      "port": "Edron",
      "fare": 20,
      "postmanDiscount": true,
      "destination": WAYPOINTS.BOAT_EDRON_FERRY,
      "premium": false,
    }
  ],
  [
    "eremo",
    {
      "port": "Eremo",
      "fare": 0,
      "destination": WAYPOINTS.BOAT_EREMO,
      "premium": false,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Pemaret's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Eremo") {
    return "Oh, you know the good old sage Eremo. I can bring you to his little island. Do you want me to do that?";
  }

  return `Do you want to get to ${travelOffer.port} for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Maybe later.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Here we go!";
}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I am sorry, but you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe later.";
}

NPCScript.prototype.onFocus = function(player) {
  let title = player.getSex().isFemale() ? "young lady" : "young man";
  this.say(`Greetings, ${title}. Looking for a passage or some fish, ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. You are welcome.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Pemaret, the fisherman.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a fisherman and I take along people to Edron. You can also buy some fresh fish.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "sea")) {
      this.say("I love to sail on the seas of Tibia.");
      continue;
    }
    if(this.matches(input, "cormaya") || this.matches(input, "isle")) {
      this.say("It's a lovely and peaceful isle. Did you already visit the nice sandy beach?");
      continue;
    }
    if(this.matches(input, "beach")) {
      this.say("There is a nice sandy beach in the west of Cormaya.");
      continue;
    }
    if(this.matches(input, "ship") || this.matches(input, "boat") || this.matches(input, "passage")) {
      this.say("My boat is ready to bring you to Edron.");
      continue;
    }

    if(this.matches(input, "edron")) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, "edron");
      return this.travelState;
    }

    if(this.matches(input, "eremo") || this.matches(input, "sage")) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, "eremo");
      return this.travelState;
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
