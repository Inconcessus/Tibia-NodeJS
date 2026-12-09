import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Iwan's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Feel welcome ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye, bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I'm Iwan.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell gems of all kind.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you various gems, pearls or some wonderful jewels.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It should be ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I am sure even the king would appreciate my wares.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I know not much about the local army.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I hope the academy is safe from his assaults.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am sure you'd easily recognize it by the gems attached to it.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We supply Thais with gems found on this isle.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I know only so little about our world. It's a pity.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I never visited that city.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Our island is rich in precious stones.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I haven't been told anything of interest lately.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you various gems, pearls or some wonderful jewels.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("You can buy and sell small diamonds, small sapphires, small rubies, small emeralds, and small amethysts.");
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

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I am busy here, ${player.getName()}. Wait.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
