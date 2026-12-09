import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Velvet's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, but I'm sure, it would fit nicely into your house.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to our shop, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Velvet. How can I help you?");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm working here in this shop. Are you interested in any of our goods?");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("I sell pillows and tapestries.");
      continue;
    }
    if(this.matches(input, "pillow")) {
      this.say("I can offer small pillows, round pillows, square pillows and heart pillows. Which one might it be?");
      continue;
    }
    if(this.matches(input, "curtain")) {
      this.say("Well, actually it's better to call them tapestries.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
