import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Scott, who keeps the inn on Senja
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I'm the keeper of the inn. You can buy food here.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Scott.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Oh, I'm happy to live in this world full of thrilling things.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("It's the capital in the southwest of Tibia.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Sometimes I travel to Carlin and visit the market.");
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("She is a strong and wise leader. We owe protection from evil monsters to her.");
      continue;
    }
    if(this.matches(input, "senja")) {
      this.say("It's a peaceful island. Cold and lonesome but I like it.");
      continue;
    }
    if(this.matches(input, "mage") || this.matches(input, "castle")) {
      this.say("It is said that there are some secrets to discover around the mage's castle.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("You can get bread, cheese, ham, or meat.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }

  }

}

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
  this.say(`Welcome to my little inn, ${player.getName()}.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("I hope to see you again.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("I hope to see you again.");
}

export { NPCScript };
