import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Yanni's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Salutations, ${player.getName()}. Welcome to the Ironhouse, warehouse of Abran Ironeye.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Thanks for doing business with us, traveller!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Yanni.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I work for Abran Ironeye in the armor department.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("If you'd like to help, then buy something, because I'm paid on a commisioned basis.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell armor, legs, helmets, and shields.");
      continue;
    }
    if(this.matches(input, "shop") || this.matches(input, "market") || this.matches(input, "ironhouse")) {
      this.say("This shop belongs to Abran Ironeye.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "abran", "ironeye")) {
      this.say("A very hard boss, but if you ever talk to him, tell him I said he's a great man.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I don't believe in the excalibug myth.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I know nothing of interest.");
      continue;
    }
    if(this.matches(input, "commision")) {
      this.say("Commison is when you get paid only when you sell something. If I don't make some sales soon, my kids will get hungry!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Monsters? Where! I'm horrified of monsters.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You're welcome.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell armor, legs, helmets, and shields.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling chain helmets. Do you want to buy any?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling chain and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("How rude...");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("How rude...");
}

export { NPCScript };
