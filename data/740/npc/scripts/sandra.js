import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sandra's lightweight conversation script.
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

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye and please come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "name")) {
      this.say("I am lady Sandra Astralian.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell potions and magic fluids.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Buy a watch.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I was guest at his castle on my visits to Thais.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Do I look as if I'd fraternize with such people?");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A disgusting person indeed.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am not interested in tales only kids belive in.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("A city full of disgusting people with ill manners.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is a place of barbarianism.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I plan to visit this city one day.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Isn't it a wonderful town?");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Nothing I would talk to you about.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "fluid")) {
      this.say("I'm selling life and mana fluids and several potions.");
      continue;
    }
    if(this.matches(input, "potion")) {
      this.say("I'm selling potions of slime, blood, urine, oil, and distilled water.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am busy right now. Please wait a moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
