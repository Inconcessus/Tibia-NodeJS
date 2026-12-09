import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ishina's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings and good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Ishina.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a jeweller. Maybe you want to have a look at my wonderful offers.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you various gems, pearls, or some wonderful jewels.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Currently it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("The caliph buys the most precious gems and jewellery for himself.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Oh, I am not an expert in mythology and philosophy. Better ask the enlightened Kasmir about this.");
      continue;
    }
    if(this.matches(input, "kasmir")) {
      this.say("You will find Kasmir in the Muhayin. He's a philosopher and teacher in the ways of Daraman.");
      continue;
    }
    if(this.matches(input, "muhayin")) {
      this.say("It's the sacred tower. A place of solitude and meditation.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you various gems, pearls, or some wonderful jewels.");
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
  this.say(`Sorry ${player.getName()}, I will talk to you in a minute.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
