import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Julian's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You need some more money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Oh well, next time perhaps.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, ${player.getName()}! May I help you?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I make instruments and sometimes I'm wandering through the lands of Tibia as a bard.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't know what time it is.");
      continue;
    }
    if(this.matches(input, "music")) {
      this.say("Music is the food of love.");
      continue;
    }
    if(this.matches(input, "bard")) {
      this.say("Bards from all over the world come here to buy their instruments.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "instrument")) {
      this.say("Here you can buy lyres, lutes, drums, and simple fanfares. I also have a piano and a harp.");
      continue;
    }
    if(this.matches(input, "instruments")) {
      this.say("I can offer you a piano or a harp. What would you like?");
      continue;
    }

    if(this.matches(yield, "name")) {
      this.say(player.getSex().isFemale() ? "My name is Julian, my lady." : "My name is Julian, sire.");
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, I am busy right now, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
