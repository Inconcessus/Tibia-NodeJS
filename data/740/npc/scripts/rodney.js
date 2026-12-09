import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rodney's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I'm sorry, you are out of funds.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Too bad.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, ${player.getName()}. Can I help you?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}.`);
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I sell some local fruits.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Rodney.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("King Tibianus! May the gods bless him!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I am glad that the Thaian garrison is here to protect us.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Sounds like the name of a foreign soup to me.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("What is that? Is it tasty?");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The Thaian protectorate serves our beloved Venore well.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I have seen only little of it.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("We have little contact with far Carlin, but I heared some renegade Amazons are terrorizing the area.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Our climate is quite rough, so we can only grow wheat here, but no fruits.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor") || this.matches(input, "amazon")) {
      this.say("Rumour goes that some amazons, who where banished from Carlin, took refuge near the swamps.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer") || this.matches(input, "food")) {
      this.say("I can offer some of the local fruits.");
      continue;
    }
    if(this.matches(input, "fruit")) {
      this.say("I have apples, cherries, grapes, and pears. What would you like?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a moment, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
