import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SEX } from "#player/sex.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Graubart, captain of the Seahawk, who greets men and women apart
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "work")) {
      this.say("I'm sorry, but it is too dangerous nowadays. Too many storms out there. Come back in some months and we will see.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Graubart, captain of the great Seahawk!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a merchant. I sail all over the world with my ship and trade with many different races!");
      continue;
    }
    if(this.matches(input, "races")) {
      this.say("You know; elves, dwarfs, lizardmen, minotaurs and many others.");
      continue;
    }
    if(this.matches(input, "ship") || this.matches(input, "seahawk")) {
      this.say("Ah, my whole proud: My ship named Seahawk. We rode out so many stormy nights together. I think I couldn't live without it.");
      continue;
    }
    if(this.matches(input, "trade")) {
      this.say("I trade nearly everything, for example weapons, food, water, and even magic runes.");
      continue;
    }
    if(this.matches(input, "merchant")) {
      this.say("A merchant is someone who trades goods with other people and tries to make a little profit. *laughs*");
      continue;
    }
    if(this.matches(input, "weapons") || this.matches(input, "water") || this.matches(input, "magic", "runes")) {
      this.say("Sorry, sold out.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Sorry, sold out. Ask Bruno.");
      continue;
    }
    if(this.matches(input, "bruno")) {
      this.say("Bruno is one of the best sailors I know. He is nearly as good as me. *laughs loudly*");
      continue;
    }
    if(this.matches(input, "aneus")) {
      this.say("Hmm, I don't know him very well. But he has a very nice story to tell.");
      continue;
    }
    if(this.matches(input, "marlene")) {
      this.say("Pssst. Marlene is not near right now...? You know... she is a lovely woman, but she talks too much! So I always try to keep distance from her because she can't stop talking.");
      continue;
    }

  }

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Offers work on the Seahawk, addressing the visitor by their sex
   */

  if(player.getSex().getSex() === SEX.FEMALE) {
    this.say(`Ahoi, young lady ${player.getName()}. Looking for work on my ship?`);
    return;
  }

  this.say(`Ahoi, young man ${player.getName()}. Looking for work on my ship?`);

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye and don't forget me!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
