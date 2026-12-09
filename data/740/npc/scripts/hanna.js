import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hanna's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, please come in, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am a jeweler. Maybe you want to have a look at my wonderful offers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Hanna.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Currently it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you various gems, pearls or some wonderful jewels.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("You can buy and sell small diamonds, sapphires, rubies, emeralds, and amethysts.");
      continue;
    }
    if(this.matches(input, "pearl")) {
      this.say("There are white and black pearls you can buy or sell.");
      continue;
    }
    if(this.matches(input, "jewel")) {
      this.say("Currently you can purchase wedding rings, golden amulets, and ruby necklaces.");
      continue;
    }
    if(this.matches(input, "talon")) {
      this.say("I don't trade or work with these magic gems. It's better you ask a mage about this.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am already talking to a customer.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
