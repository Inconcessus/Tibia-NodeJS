import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Timur's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Nice to do business with you.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You've not enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, maybe next time.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Hey, you do not have one.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Welcome to my little shop, adventurer! First read my blackboards.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye, bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am selling equipment. Do you want something?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Timur. Sorry, I have not much equipment for sale. The business is running low.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I am sorry, I have no watch.");
      continue;
    }
    if(this.matches(input, "fibula")) {
      this.say("It's a very nice isle. But we don't have enough weapons to defeat the many wolves.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I can sell you a viking helmet in a very good quality.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("If you are looking for food, buy a rod and go fishing.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("At the moment I have no weapons to offer. Weapons are very rare on this isle, so I have to buy a few.");
      continue;
    }
    if(this.matches(input, "fluid")) {
      this.say("The magic shops have a monopole on fluids now... argl!");
      continue;
    }
    if(this.matches(input, "timur")) {
      this.say("I am Timur. Sorry, I have not much equipment for sale. The business is running low.");
      continue;
    }
    if(this.matches(input, "wolf") || this.matches(input, "wolves")) {
      this.say("They are everywhere around the village.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("The magic shops have a monopole on fluids now... argl!");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I sell torches, scrolls, documents, parchments, ropes, fishing rods, arrows, bolts, and a nice helmet.");
      continue;
    }
    if(this.matches(input, "ammo") || this.matches(input, "ammunition")) {
      this.say("I have arrows and bolts in this shop.");
      continue;
    }
    if(this.matches(input, "bow")) {
      this.say("We have too few bows on this isle for our hunters.");
      continue;
    }
    if(this.matches(input, "crossbow")) {
      this.say("We have too few crossbows on this isle for our hunters.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, I am already talking to a customer, ${player.getName()}. Wait, please.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
