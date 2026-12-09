import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Digger's lightweight conversation script.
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
  return "Here you are. There is a deposit of 5 gold on the vial.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Don't overestimate my patience.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Don't overestimate my patience.";
}

NPCScript.prototype.vialDepositNone = function() {
  return "Don't overestimate my patience.";
}

NPCScript.prototype.vialDepositDecline = function() {
  return "Don't overestimate my patience.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, ${player.getName()} is that you? You look inconveniently healthy.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "digger")) {
      this.say("So what?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("They call me Digger, that fine with me.");
      continue;
    }
    if(this.matches(input, "frans")) {
      this.say("I think the FRANS is bugged.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "job")) {
      this.say("I am selling some potions.");
      continue;
    }
    if(this.matches(input, "sorcerer") || this.matches(input, "druid")) {
      this.say("The way of the magicwielder is the only way to true power.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "market")) {
      this.say("This is the magic market. Just have a look around.");
      continue;
    }
    if(this.matches(input, "vladruc") || this.matches(input, "urghain")) {
      this.say("Better don't cross the master!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("An upstart of minor skills and great ambitions.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Just a knights' legend.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "potion")) {
      this.say("You may be interested in my life and mana fluids.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}, your time will finally come.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
