import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Benjamin's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello. How may I help you ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("It was a pleasure to help you.");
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
      if(POSTMAN.hasStartedMeasurements(player) && !POSTMAN.hasMeasurement(player, MEASUREMENT.BENJAMIN)) {
        this.say("Oh they dont change that much since in the old days as... <tells a boring and confusing story about a cake, a parcel, himself and two squirrels, at least he tells you his measurements in the end>");
        POSTMAN.recordMeasurement(player, MEASUREMENT.BENJAMIN);
      }
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Benjamin.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am working here at the post office. If you have questions about the Royal Tibia Mail System or the depots ask me.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "ferumbras") || this.matches(input, "general")) {
      this.say("TO THE ARMS! MAN THE WALLS! FERUMBRAS IS NEAR!");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("NO! NO! NO! GO AWAY!.");
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("That name sounds familiar... who might that be...");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("Hm, I think I heard about that guild... oh wait, I am a member!");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("Uh... oh... Uhm... Join what?");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("Its just... I mean... there was that road, oh yes, its that house at that road.");
      continue;
    }
    if(this.matches(input, "office")) {
      this.say("I am always in my office. You are welcome at any time.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now it's ${gameServer.world.clock.getTimeString()}. Maybe you want to buy a watch?`);
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens. Hail our king!");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Oops, the king? I... can't remember his name...");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Ah, King Tibianus, our wise ruler. He is sick for some time, isn't he?");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("Ooooh, nice man, visits me often... I think.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("She is SO pretty!");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("Oh, young Harkath will be a fine warrior some day.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Ham? No thanks, I ate fish already.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("Frodo... Frodo... ? Uhm... isn't that the man that brings me food at lunchtime?");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He sells equipment.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Oh, she lives next door. I think she's a dentist, I sometimes hear some cries.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("This Muriel has a lot of correspondence.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Never heared of him.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("He is always talking of healing me but I am fine... I fear he is a little nuts, poor man.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He hangs around here quite often. He claimes, I inspire him.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("This naughty child, always stealing apples!");
      continue;
    }
    if(this.matches(input, "sherry")) {
      this.say("I don't drink alcohol while on duty.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I can't remember that someone named like that lives here.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, I don't read the letters we transmit.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("This is the town you are currently in.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("You can sent letters and parcels to Carlin.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("The young sorcerer is a good businessman.");
      continue;
    }
    if(this.matches(input, "quero")) {
      this.say("I love his music! He is my best friend and I visit him as often as I can.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I am already talking to a customer, ${player.getName()}. Please wait a moment.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say(`It was a pleasure to help you ${player.getName()}.`);
}
NPCScript.prototype.onAbandon = function(player) {
  this.say(`It was a pleasure to help you ${player.getName()}.`);
}

export { NPCScript };
