import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ulrik, the smith of Greenshore
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "shop")) {
      this.say("I am a smith. Do you need anything I make?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Ulrik.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("What can a simple man as me say about a king?");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Oh, I only heard frigthening tales about him.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Every now and then an adventurer like you comes here looking for it.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("We live too far away from Thais to hear anything that truly is 'new'.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Sorry, I have no clue how to help you.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Most monsters live far away, so you can feel safe here in Greenshore.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("They say north of Thais is a deep dungeon.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? I sell weapons and armor.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are weapons and armor.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have longswords, battle hammers, and battle axes. What do you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I have scale armor, soldier helmets, and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I'm sorry, but I don't buy used equipment.");
      continue;
    }

  }

}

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
  this.say(`Hello ${player.getName()}. What can I do for you?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye for now.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye for now.");
}

export { NPCScript };
