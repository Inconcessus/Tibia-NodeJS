import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tokel, the farmer of Greenshore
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
  this.say(`Hi there, ${player.getName()}.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am busy right now. Please wait a minute.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * He has a farm to run, and says so to whoever asks him for the time
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thank you.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell some food.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a farmer, and proud of it.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Tokel.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Sorry, I have no idea how to help you.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("It's relatively peaceful here.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Here are no dungeons as far as I know.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I pray to Crunor to bless our harvests.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I wish I'd be as rich as him.");
      continue;
    }
    if(this.matches(input, "greenshore")) {
      this.say("The soil is a bit dry and there are a lot of stones. It's very hard to work this soil.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "weapon") || this.matches(input, "spell")) {
      this.say("I know nothing but about such stuff.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I have not seen much of it yet. I am thinking about moving to Edron soon.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The city is too lousy and crowded for my taste.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("They say life is easy there, the soil is rich, the city save. One day I might move there.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "buy")) {
      this.say("I can offer you bread, cheese, ham, or meat.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }

    if(this.matches(input, "time")) {
      this.say("Oh, now that you mention it: I have much left to do, please excuse me.");
      return null;
    }

  }

}

export { NPCScript };
