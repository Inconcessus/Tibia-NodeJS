import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Carina's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, make sure to come back, as soon as you have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Perhaps next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, ${player.getName()}. I am looking forward to trade with you.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Carina Carlson.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell some of the most beautiful jewels of the lands.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling jewels, just have a look.");
      continue;
    }
    if(this.matches(input, "jewel")) {
      this.say("We offer wedding rings, golden amulets, and ruby necklaces.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I am selling jewels, just have a look.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please, ${player.getName()}, give me another minute with our other customer first.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
