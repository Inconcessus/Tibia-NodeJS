import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Azil's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Oh thank you, most generous one. Here are your wares.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, but your purse is as empty as the eye socket of a ghoul.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe we can trade another day.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here is your money. It was a pleasure to deal with you.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you don't own one.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted ${player.getName()}! See the armors: harder than the scales of a dragon, lighter than a feather.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Azil Ibn Izal.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell various kinds of masterly crafted armor. The wares I offer are as numerous as the sand of the desert.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are armor, helmets, trousers, and shields.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I sell various kinds of masterly crafted armor. The wares I offer are as numerous as the sand of the desert.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now, o honoured one.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy armor, helmets, and shields.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("O brave one! Before you go there, please make sure that you buy the best armor you can afford.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome, o richest of the wealthiest.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("So, what do you need? I sell armor, helmets, shields, and trousers.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("You see me sad, but you have to ask another tradesman for that.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling leather helmets, chain helmets, brass helmets, and viking helmets. What do you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling leather armor, chain armor, and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields, brass shields, and plate shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs and brass legs. What do you need?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("One moment please, o honoured customer.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye, honoured customer. It was a pleasure to talk to you.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye, honoured customer. It was a pleasure to talk to you.");
}

export { NPCScript };
