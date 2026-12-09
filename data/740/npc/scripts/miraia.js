import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Miraia's lightweight conversation script.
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
  this.say(`Daraman's blessings, ${player.getName()}. Welcome to the Enlightened Oasis.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Daraman's blessings. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "tavern")) {
      this.say("I am the owner of this tavern, this oasis for the thirst, home of shadow and relaxation.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He's my cousin and lives in Thais.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Miraia.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't worry about time right now.");
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("Sadly the caliph does not visit this humble place.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Travellers talked to me about his evilness. Thrice damned be his name.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Some foolish adventurers seek for it in the haunted ruins of Drefia.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is a place of evil and corruption.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Here we are far away from the temptations of the world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("At least they shun alcohol over there.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("Oh, just listen to the tales told by the other visitors.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I can offer you food and drinks.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("I can offer you lemonade, milk, and water.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I will serve you in a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
