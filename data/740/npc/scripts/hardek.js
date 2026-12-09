import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hardek's lightweight conversation script.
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

    if(this.matches(input, "job") || this.matches(input, "forestaller")) {
      this.say("I am buying some weapons and armors.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Hardek, the forestaller.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I buy stuff. If you want to sell something, offer it to me, and we'll see if it catches my interest.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }

  }

}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}! Do you need my services?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye. Visit me whenever you want to sell something.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please ${player.getName()}, I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
