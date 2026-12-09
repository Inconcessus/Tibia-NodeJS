import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bruno, the fisherman of Northport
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

    if(this.matches(input, "name")) {
      this.say("My name is Bruno.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("My job is to catch fish and to sell them here.");
      continue;
    }
    if(this.matches(input, "graubart")) {
      this.say("I like this old salt. I learned much from him. Whatever. You like some fish? *grin*");
      continue;
    }
    if(this.matches(input, "marlene")) {
      this.say("Ah yes, my lovely wife. God forgive her, but she can't stop talking. So my work is a great rest for my poor ears. *laughs loudly*");
      continue;
    }
    if(this.matches(input, "aneus")) {
      this.say("Hmm, I don't know him very well. But he has a very nice story to tell.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "offer")) {
      this.say("Well, I sell freshly caught fish. You like some? Of course, you can buy more than one at once. *grin*");
      continue;
    }

  }

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Come back when you have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "*grumble* Maybe next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ahoi, ${player.getName()}. You want to buy some fresh fish?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye and come again!");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye and come again!");
}

export { NPCScript };
