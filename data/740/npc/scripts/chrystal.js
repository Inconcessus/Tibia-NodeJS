import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Chrystal's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`At your service ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Who is next?");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "measurements")) {
      if(POSTMAN.hasStartedMeasurements(player) && !POSTMAN.hasMeasurement(player, MEASUREMENT.CHRYSTAL)) {
        this.say("If its necessary ... <tells you her measurements>");
        POSTMAN.recordMeasurement(player, MEASUREMENT.CHRYSTAL);
      }
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Chrystal.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am responsible for this post office.");
      continue;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("Mr. Postner is the leader of our guild and the most prominent postofficer in the whole land.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("Yes, our guild is the lifeblood of the tibia cominity so to say.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("You can apply to join only at our headquarter.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("You can find it on the road from Thais to Kazordoon.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Hail to the king!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("The army ensures the safety of the traderoutes and of our mail system.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I bet he never gets any letters.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Better ask knights about that.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Our post system spans the entire known world.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "carlin") || this.matches(input, "kazordoon") || this.matches(input, "ab", "dendriel")) {
      this.say("We deliver letters and parcels even there.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Our post system even delivers letters and parcels to and from this isle.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Sorry, that's postal secret.");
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

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please be patient ${player.getName()}. I'll be with you in moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
