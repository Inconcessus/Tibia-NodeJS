import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Odemara's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I am sorry, but you don't have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Too bad, perhaps we can trade on the next occasion you visit us.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Excellent. Here is your money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "I am sorry, but you do not have one.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, dear ${player.getName()}. Have a look at our offers.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Odemara Taleris, it's a pleasure to meet you.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am responsible for buying and selling gems, pearls, and the like.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("We offer a great assortment of gems and pearls.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("We offer a great assortment of gems and pearls.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("We trade small diamonds, sapphires, rubies, emeralds, and amethysts.");
      continue;
    }
    if(this.matches(input, "pearl")) {
      this.say("We trade white and black pearls.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I am deeply sorry, dear ${player.getName()}, but I am busy with a customer. Please wait a moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
