import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { PostOfficeClerk } from "#npc/npc-trait-postman.js";
import { POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lokur Stampsmasher, the royal postdwarf
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: post-office information and stationery sales
Object.assign(NPCScript.prototype, PostOfficeClerk.prototype);

NPCScript.prototype.postOfficeMailAnswer = function(player) {
  return "The mail system enables you to send and receive letters and parcels. You can buy them here if you want.";
}

NPCScript.prototype.postOfficeMailDecline = function(player) {
  return "Is there anything else, I can do for you?";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho ${player.getName()}. May I help you?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Come back if you need my services.");
}

NPCScript.prototype.answerMeasurements = function(player) {

  /*
   * NPCScript.answerMeasurements
   * He has no idea what his own measurements are and sends the errand on to his armorer
   */

  if(POSTMAN.hasLokurReferral(player)) {
    this.say("Ask Kroox about that stuff.");
    return;
  }

  if(POSTMAN.hasStartedMeasurements(player)) {
    this.say("Come on, I have no clue what they are. Better ask my armorer Kroox for such nonsense. Go and ask him for good ol' Lokurs measurements, he'll know.");
    POSTMAN.referToKroox(player);
  }

}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  /*
   * NPCScript.baseState
   * The mail, what it costs, and the one errand that runs through him
   */

  while(true) {

    let input = yield;

    let stationery = this.postOfficeStationeryState(input);

    if(stationery !== null) {
      return stationery;
    }

    if(this.matches(input, "mail")) {
      this.say("The mail system was invented by dwarfs! Do you want me to tell you about it?");
      return this.postOfficeMailState;
    }
    if(this.matches(input, "measurements")) {
      this.answerMeasurements(player);
      continue;
    }
    if(this.matches(input, "office")) {
      this.say("It's not big but I like the company.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Too bad, I forgot my watch at home.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Our king has a treasure room and does not need a depot.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais")) {
      this.say("Imagine, they have a postoffice their too, jawoll.");
      continue;
    }
    if(this.matches(input, "kevin") || this.matches(input, "postner")) {
      this.say("Ah, this human is persistant as a dwarf. A worthy leader indeed, jawoll.");
      continue;
    }
    if(this.matches(input, "postmasters", "guild")) {
      this.say("The guild keeps things running. Organized and reliable. I appreciate that, jawoll.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("Our members are handpicked by Kevin postner in our headquarter.");
      continue;
    }
    if(this.matches(input, "headquarter")) {
      this.say("Its south of kazordoon. Just follow that road, can't miss it.");
      continue;
    }
    if(this.matches(input, "depot")) {
      this.say("The depots are very easy to use. Just step in front of them and you will find your items in them. They are free for all tibian citizens.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the royal postdwarf and damned proud of it.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Lokur Stampsmasher, son of Earth of the Dragoneaters.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling letters and parcels.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am busy right now. One moment please.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
