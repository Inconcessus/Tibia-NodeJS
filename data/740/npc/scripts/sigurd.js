import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sigurd's lightweight conversation script.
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
  this.say(`Welcome to the magic store, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Sigurd Fireworker, brother to Etzel Fireworker, son of fire, of the Molten Rocks.");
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
    if(this.matches(input, "job")) {
      this.say("I help my brother handling his little magic store so he can focus on studying spells.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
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
  this.say(`You next ${player.getName()}, jawoll!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
