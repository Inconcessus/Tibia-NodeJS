import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Jakahr's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, mourned pilgrim. How may I help you ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("It was an honour to serve you.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;

    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("Even in our lands the name of the guildmaster is held in great respect.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("The guild plays a vital role in the economy of the known world.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("Please travel to our headquarters if you wish to join our guild.");
      continue;
    }
    if(this.matches(input, "headquarters")) {
      this.say("You can find them to the south of the dwarven city of Kazordoon.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a member of the Postmasters Guild. If you have questions about the Royal Tibia Mail System or the depots, ask me.");
      continue;
    }
    if(this.matches(input, "office")) {
      this.say("I am always here in my office. You are welcome to visit me anytime.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Jakahr.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`The time is ${gameServer.world.clock.getTimeString()}, pilgrim.`);
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are easy to use. Just open a locker to find your items there.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A weapon of legend. We rarely hear stories about it around here, however.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("It does not befit a member of my position to spread rumours and stories, pilgrim.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is the capital of a kingdom on a far-off continent.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is a city far, far away from here. They say it is run by women and druids.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("On this continent, the only place of real importance is our city.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("A minor settlement to the north.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("As far as I can tell he was some philosopher.");
      continue;
    }
    if(this.matches(input, "ankrahmun") || this.matches(input, "city")) {
      this.say("This city is a safe haven that protects its citizens from the dangers of the desert.");
      continue;
    }
    if(this.matches(input, "pharaoh") || this.matches(input, "arkhothep")) {
      this.say("The pharaoh keeps this city safe. He is both our political and our spiritual leader.");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "uthun") || this.matches(input, "akh", "rah", "uthun") || this.matches(input, "akh") || this.matches(input, "rah")) {
      this.say("Sorry, but you should discuss religous issues like these in the temple. I am not a priest, and there is little I can tell you about it.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("Fights are frequently staged in the arena to entertain the people.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("You can't miss the palace. It is probably the biggest pyramid in the whole world.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple is to the east of the city.");
      continue;
    }

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "mail")) {
      this.say("Our mail system is unique! And everyone can use it. Do you want to know more about it?");
      return this.postOfficeMailState;
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I am already talking to a customer, ${player.getName()}. Please wait a moment.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say(`It was an honour to serve you, ${player.getName()}.`);
}
NPCScript.prototype.onAbandon = function(player) {
  this.say(`It was an honour to serve you, ${player.getName()}.`);
}

export { NPCScript };
