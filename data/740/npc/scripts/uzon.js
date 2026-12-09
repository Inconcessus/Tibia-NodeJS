import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { PASSAGE, POSTMAN } from "#data/player-storage/quests/postman.js";

const LINE_PASSAGES = new TravelRoutes(new Map([
  [
    "edron",
    {
      "port": "Edron",
      "destination": WAYPOINTS.CARPET_EDRON,
      "fare": 60,
      "postmanDiscount": true,
    }
  ],
  [
    "darashia",
    {
      "port": "Darashia",
      "destination": WAYPOINTS.CARPET_DARASHIA,
      "fare": 60,
      "postmanDiscount": true,
    }
  ]
]));

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Uzon's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {

  if(travelOffer.port === "Darashia") {
    return `Do you want to get a ride to ${travelOffer.port} on Darama for ${travelOffer.fare} gold?`;
  }

  return `Do you want to get a ride to ${travelOffer.port} for ${travelOffer.fare} gold?`;
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "You shouldn't miss the experience.";
}

NPCScript.prototype.travelNoPremium = function(player, travelOffer) {

  if(travelOffer.port === "Darashia") {
    return "I'm sorry, but you need a premium account in order to enter Darama.";
  }

  return `I'm sorry, but you need a premium account in order to enter ${travelOffer.port}.`;
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Hold on!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Daraman's blessings, traveller ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;
    let destination = this.matches(input, "darama") ? "darashia" : input;

    if(LINE_PASSAGES.serves(destination)) {
      context.travelOffer = LINE_PASSAGES.getOffer(context.player, destination);

      if(this.matches(destination, "edron") && POSTMAN.isAwaitingPassage(context.player, PASSAGE.UZON_TO_EDRON)) {
        return this.postmanPassageState;
      }

      return this.travelState;
    }

    if(this.matches(input, "name")) {
      this.say("I am known as Uzon Ibn Kalith.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a licensed Darashian carpetpilot. I can bring you to Darashia or Edron.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now. The next flight is scheduled soon.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("The caliph welcomes travellers to his land.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Oh, there is so much to tell about Daraman. You better travel to Darama to learn about his teachings.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I would never transport this one.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("So you heared about haunted Drefia? Many adventures travel there to test their skills against the undead: vampires, mummies, and ghosts.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Some people claim it is hidden somewhere under the endless sands of the devourer desert in Darama.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is noisy and overcroweded. That's why I like Darashia more.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I have seen almost every place on the continent.");
      continue;
    }
    if(this.matches(input, "continent")) {
      this.say("I could retell the tales of my travels for hours. Sadly another flight is scheduled soon.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Just another Thais but with women to lead them.");
      continue;
    }
    if(this.matches(input, "flying", "carpet")) {
      this.say("You can buy flying carpets only in Darashia.");
      continue;
    }
    if(this.matches(input, "fly")) {
      this.say("I transport travellers to the continent of Darama for a small fee. So many want to see the wonders of the desert and learn the secrets of Darama.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I heard too many news to recall them all.");
      continue;
    }
    if(this.matches(input, "passage") || this.matches(input, "transport") || this.matches(input, "ride") || this.matches(input, "trip")) {
      this.say("I can fly you to Darashia on Darama or Edron if you like. Where do you want to go?");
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
    POSTMAN.completePassage(context.player, PASSAGE.UZON_TO_EDRON);
  }

  return nextState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hastiness is not the way of the people of Darama, ${player.getName()}. Give me the time I need here.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Daraman's blessings.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Daraman's blessings.");
}

export { NPCScript };
