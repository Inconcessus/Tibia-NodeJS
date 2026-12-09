import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Luna's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function() {
  this.say("Greetings, traveller.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Goodbye, traveller.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I'm called Luna.");
      continue;
    }
    if(this.matches(input, "offers")) {
      this.say("I sell various herbs, mushrooms, and flowers.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell various herbs, mushrooms, and flowers.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't know.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I don't know much about the king, sorry.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "heal")) {
      this.say("I sometimes heal soldiers with my herbal mixtures.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Mentioning his name makes me shiver.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am not an expert for weapons.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "tibia") || this.matches(input, "carlin") || this.matches(input, "edron")) {
      this.say("I prefer the wilderness to cities.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I fear I know nothing new that is of any importance.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm selling various herbs, mushrooms, and flowers.");
      continue;
    }
    if(this.matches(input, "herbs")) {
      this.say("I have stone herbs, star herbs, and ferns. What do you want?");
      continue;
    }
    if(this.matches(input, "mushroom")) {
      this.say("I have white, red, and brown mushrooms. Which one do you want?");
      continue;
    }
    if(this.matches(input, "flowers")) {
      this.say("I have red roses and tulips. What do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Sorry, I'm too busy now.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
