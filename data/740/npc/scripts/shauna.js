import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

// The answers she gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "waterpipe", [
    "Oh, there's a waterpipe in one of my cells? ...",
    "I guess my last prisoner forgot it there."
  ] ],
  [ "pipe", [
    "Oh, there's a waterpipe in one of my cells? ...",
    "I guess my last prisoner forgot it there."
  ] ],
  [ "prisoner", [
    "My last prisoner? Hmm. ...",
    "I think he was some guy from Darama. Can't remember his name. ...",
    "He was here just for one night, because he got drunk and annoyed our citizens. ...",
    "Obviously he wasn't pleased with this place, because he headed for Thais the next day. ...",
    "Something tells me that he won't stay out of trouble for too long."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Shauna's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("Howdy!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE QUEEN!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("No news are good news.");
      continue;
    }
    if(this.matches(input, "queen") || this.matches(input, "leader")) {
      this.say("HAIL TO QUEEN ELOISE!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("What do you think? I am the sheriff of Carlin.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Just fine.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("If they make trouble, I'll put them behind bars like all others.");
      continue;
    }
    if(this.matches(input, "general") || this.matches(input, "bonecrusher")) {
      this.say("The Bonecrusher family is ideally suited for military jobs.");
      continue;
    }
    if(this.matches(input, "enemies") || this.matches(input, "enemy") || this.matches(input, "criminal") || this.matches(input, "murderer")) {
      this.say("If you have a crime to report and clues, then do it, but dont waste my time.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is one of the safest places in Carlin.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("Our people are fine and peaceful.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("I bet they spy on us... not my business, however.");
      continue;
    }
    if(this.matches(input, "todd")) {
      this.say("I scared this bigmouth so much that he left the town by night. HO, HO, HO!");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("The city is is a peacful place, and it's up to me to keep it this way.");
      continue;
    }
    if(this.matches(input, "hain")) {
      this.say("He is the guy responsible to keep the sewers working. Someone has to do such kind of jobs. I can't handle all the garbage of the city myself.");
      continue;
    }
    if(this.matches(input, "rowenna") || this.matches(input, "weapon")) {
      this.say("Rowenna is one of our local smiths. When you look for weapons, look for Rowenna.");
      continue;
    }
    if(this.matches(input, "armor") || this.matches(input, "cornelia")) {
      this.say("Cornelia is one of our local smiths. When you look for armor, look for Rowenna.");
      continue;
    }
    if(this.matches(input, "legola")) {
      this.say("She has the sharpest eye in the region, I'd say.");
      continue;
    }
    if(this.matches(input, "padreia")) {
      this.say("Her peacefulness is sometimes near stupidity.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I worship Banor of course.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("For me, he's the god of justice.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("His cult is forbidden in our town.");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("Wouldn't wonder if some males worship him secretly. HO, HO, HO!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I deal more with the human mosters, you know? HO, HO, HO!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Would certainly make a good butterknife. HO, HO, HO!");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("The only thing that rebels here now and then is the stomach of a male after trying to make illegal alcohol. HO, HO, HO!");
      continue;
    }
    if(this.matches(input, "alcohol")) {
      this.say("For obvious reasons it's forbidden in our city.");
      continue;
    }

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "sell")) {
      this.say("Would you like to buy the general key to the town?");
      return this.keyJokeState;
    }

  }

}

NPCScript.prototype.keyJokeState = function*() {

  while((yield) !== "yes") {
    // The source only responds to an affirmative answer and otherwise remains in the topic.
  }

  this.say("Yeah, I bet you'd like to do that! HO, HO, HO!");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Shut up!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
