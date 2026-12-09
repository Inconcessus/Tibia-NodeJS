import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dane's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I am sorry, but you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe later.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the wave cellar, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Please come back from time to time.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "food")) {
      this.say("Sorry, we just sell drinks.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Dane.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the owner of this place of relaxation.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you milk, water, and lemonade.");
      continue;
    }
    if(this.matches(input, "saloon")) {
      this.say("I am the owner of this place of relaxation.");
      continue;
    }
    if(this.matches(input, "cellar")) {
      this.say("It's pretty, isn't it?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I heard nothing interesting lately.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you milk, water, and lemonade.");
      continue;
    }
    if(this.matches(input, "alcohol") || this.matches(input, "wine") || this.matches(input, "beer")) {
      this.say("Alcohol makes people too aggressive. We don't need such stuff in Carlin.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
