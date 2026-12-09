import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "femor hills",
    {
      "port": "Femor Hills",
      "fare": 60,
      "postmanDiscount": true,
      "destination": WAYPOINTS.CARPET_FEMOR_HILLS,
      "premium": false,
    }
  ],
  [
    "hill",
    {
      "port": "Femor Hills",
      "fare": 60,
      "postmanDiscount": true,
      "destination": WAYPOINTS.CARPET_FEMOR_HILLS,
      "premium": false,
    }
  ],
  [
    "femor",
    {
      "port": "Femor Hills",
      "fare": 60,
      "postmanDiscount": true,
      "destination": WAYPOINTS.CARPET_FEMOR_HILLS,
      "premium": false,
    }
  ],
  [
    "darashia",
    {
      "port": "Darashia",
      "fare": 40,
      "postmanDiscount": true,
      "destination": WAYPOINTS.CARPET_DARASHIA,
      "premium": false,
    }
  ],
  [
    "darama",
    {
      "port": "Darashia",
      "fare": 40,
      "postmanDiscount": true,
      "destination": WAYPOINTS.CARPET_DARASHIA,
      "premium": false,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Pino's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Femor Hills") {
    return `Do you want to get a ride to the ${travelOffer.port} for ${travelOffer.fare} gold?`;
  }

  return `Do you want to get a ride to ${travelOffer.port} on Darama for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "You shouldn't miss the experience.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Hold on!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, traveller ${player.getName()}.`);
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
      this.say("Pino at your service.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a carpetpilot. I can fly you to the Femor Hills or Darashia.");
      continue;
    }
    if(this.matches(input, "service")) {
      this.say("I am a carpetpilot. I can fly you to the Femor Hills or Darashia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("What a wonderful world. Especially if you look down on it.");
      continue;
    }
    if(this.matches(input, "passage")) {
      this.say("I can fly you to Darashia on Darama or to the Femor Hills if you like. Where do you want to go?");
      continue;
    }
    if(this.matches(input, "transport")) {
      this.say("I can fly you to Darashia on Darama or to the Femor Hills if you like. Where do you want to go?");
      continue;
    }
    if(this.matches(input, "ride")) {
      this.say("I can fly you to Darashia on Darama or to the Femor Hills if you like. Where do you want to go?");
      continue;
    }
    if(this.matches(input, "trip")) {
      this.say("I can fly you to Darashia on Darama or to the Femor Hills if you like. Where do you want to go?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "femur")) {
      this.say("You are probably talking about the FEMOR hills.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
