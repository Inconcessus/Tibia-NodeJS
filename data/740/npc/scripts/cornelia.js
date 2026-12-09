import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Cornelia's lightweight conversation script.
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

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the finest armorshop in the land, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Cornelia.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I run this armoury. If you want to proctect your life you'd better buy my wares.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy armor, helmets, and shields. Only the dwarfs can make better ones.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I run this armoury. If you want to proctect your life you'd better buy my wares.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("The ancient dwarfen clan halls are far to the east from here.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("With my armor you need not fear any monsters!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("While exploring the dungeons of the land you will learn how important a good armor is.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Sewers are males' business.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("THE GHOSTLANDS??? Make sure to buy the best protection in store before you get even close to them.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? I sell armor, helmets, shields, and trousers.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are armor, helmets, trousers, and shields.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Ask Rowenna in the other shop about it.");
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
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
