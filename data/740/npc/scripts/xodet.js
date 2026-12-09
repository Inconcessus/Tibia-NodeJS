import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Xodet's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: empty-vial buyback
Object.assign(NPCScript.prototype, VialBuyback.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {

  if(item.getId() === 2006) {
    return "Here you are. There is a deposit of 5 gold on the vial.";
  }

  return Trader.prototype.tradeSuccess.call(this, player, item);
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, please come in, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye and come again.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I'm sorcerer and trade with all kinds of magic items.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling life and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "name")) {
      this.say("I'm Xodet, the owner of this shop.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("There is a sorcerer guild in Thais. Just go in the east of the town, it is easly to find.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm selling life and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am already talking to a customer. Wait a minute, please.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye.");
}

export { NPCScript };
