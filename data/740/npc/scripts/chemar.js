import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";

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
    "edron",
    {
      "port": "Edron",
      "destination": WAYPOINTS.CARPET_EDRON,
      "fare": 40,
      "postmanDiscount": true,
      "premium": false,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Chemar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Femor Hills") {
    return `Do you want to get a ride to the ${travelOffer.port} for ${travelOffer.fare} gold?`;
  }

  return `Do you want to get a ride to ${travelOffer.port} for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "You shouldn't miss the experience.";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Hold on!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ah, the wind brings in another visitor. Feel welcome ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings!");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(LINE_PASSAGES.serves(input)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, input);
      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("My name is Chemar Ibn Kalith.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a licensed carpetpilot and responsible for the Darashian airmail. I can bring you to the Femor Hills, Edron, or you can buy letters and parcels.");
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "flying", "carpet")) {
      this.say("Do you want to buy a flying carpet for 5000 platinum coins?");
      return this.flyingCarpetState;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}, precisely.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("The caliph depends heavily on his carpetfleet for commerce and for war alike.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("The prophet of our people; praised be his name.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("This scourge of the west may have connections to the evil soils in Drefia.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("In the west a big city existed. Its people were corrupted and drew the wrath of the djinn upon them and Drefia was destroyed.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I have been almost everywhere in the world and think it's only a myth.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I think it's a rolemodel for what befalls people if they forget the teachings of Daraman.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("That city is getting noisier and more crowded each month.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("Our carpetpilots bring in too many news to recall them all.");
      continue;
    }
    if(this.matches(input, "passage") || this.matches(input, "fly") || this.matches(input, "go") || this.matches(input, "transport") || this.matches(input, "ride") || this.matches(input, "trip") || this.matches(input, "tibia")) {
      this.say("I can fly you to Femor Hills or Edron if you like. Where do you want to go?");
      continue;
    }
    if(this.matches(input, "femur")) {
      this.say("Are you sure that you are not talking about the FEMOR Hills?");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }

  }

}

NPCScript.prototype.flyingCarpetState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Maybe another day then, my friend.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.hasGold(player, 500000)) {
    this.say("You don't own enough worldly wealth to afford this item.");
    return this.baseState;
  }

  this.say("Oh, I am sorry, but you have no pilot licence.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}! Be calm as the eye of the storm, and your patience will be rewarded.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
