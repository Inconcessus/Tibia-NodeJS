import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Mirabell's lightweight conversation script.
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
  this.say(`Welcome to the Horn of Plenty, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Come back soon, traveller.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "bye")) {
      this.say("Come back soon, traveller.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the owner of this tavern, which is known far beyond Edron.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("I am the owner of this tavern, which is known far beyond Edron.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He's my cousin and lives in Thais.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Mirabell.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King Tibianus III should visit our beautiful isle more often.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("King Tibianus III should visit our beautiful isle more often.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Sadly most of them are too disciplined to visit my tavern.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I heard horrible things about him.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I heard the Knights of the True Blood are looking for it on this isle.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais will loose influence on Edron more and more.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I think Edron is the best place in Tibia.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("They should return to the Thaian realm.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("I think it is the best place in Tibia.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Oh, there are so many. Just ask other travellers like you.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you food and drinks.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("I can offer you beer, wine, lemonade, and water.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
