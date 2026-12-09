import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rose's lightweight conversation script.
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
  this.say(`Welcome to Crunor's Finest Warehouse, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("Here you may buy some of the most beautiful flowers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say(`My name is Rose, nice to meet you, ${player.getName()}.`);
      continue;
    }
    if(this.matches(input, "rose")) {
      this.say("That's me. I am not for sale. <giggles>");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I have no watch on me.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("You mean my specials, don't you?");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("I am selling beautiful flowers here.");
      continue;
    }
    if(this.matches(input, "flower") || this.matches(input, "plant")) {
      this.say("I offer indoor plants, flower bowls, god flowers, honey flowers and potted flowers. What do you need?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
