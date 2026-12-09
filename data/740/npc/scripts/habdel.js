import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Habdel's lightweight conversation script.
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

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Fine. Here is your money.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! See the fine weapons I sell.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Habdel Ibn Haqui.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell weapons that are as lethal as the bite of the desertlion and as quick as the sandwasp.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are light and heavy weapons.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I sell weapons that are as lethal as the bite of the desertlion and as quick as the sandwasp.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't worry, there is enough time left to finish our deal.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy weapons. Just ask what you need or tell me what you offer.");
      continue;
    }
    if(this.matches(input, "monster") || this.matches(input, "dungeon")) {
      this.say("With my weapons you have to fear the monsters no longer and you will brave any danger or dungeon!");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("Even the undead will fall a second time for the weapons you buy from me.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("Which of my powerful weapons do you need?");
      continue;
    }
    if(this.matches(input, "light") || this.matches(input, "light", "weapon")) {
      this.say("I have clubs, daggers, spears, swords, maces, rapiers, morning stars, and sabres. What's your choice?");
      continue;
    }
    if(this.matches(input, "heavy") || this.matches(input, "heavy", "weapon")) {
      this.say("I have the best two handed swords in Tibia. I also sell battle hammers and battle axes. What's your choice?");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("My offers are light and heavy weapons.");
      continue;
    }
    if(this.matches(input, "armor") || this.matches(input, "shield") || this.matches(input, "helmet") || this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I sell only weapons. For armor, ask Azil in the other shop.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I will have finished soon ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye and please come back soon.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye and please come back soon.");
}

export { NPCScript };
