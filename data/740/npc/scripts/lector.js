import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lector's lightweight conversation script.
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
  this.say(`Welcome to my humble shop, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Please come and buy again.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My father named me Lector.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the butcher. I am selling delicious meat.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you ham or meat.");
      continue;
    }
    if(this.matches(input, "butcher")) {
      this.say("I am the butcher. I am selling delicious meat.");
      continue;
    }
    if(this.matches(input, "father")) {
      this.say("My father, Hannibal, was the royal cook. He died some years ago in an attack of the evil Ferumbras.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "graveyard") || this.matches(input, "mausoleum")) {
      this.say("I heared, the mausoleum is haunted!");
      continue;
    }
    if(this.matches(input, "dragon", "steak")) {
      this.say("Dragon steak was the favourite meal of Tark Trueblade.");
      continue;
    }
    if(this.matches(input, "tark", "trueblade")) {
      this.say("Tark Trueblade was the greatest dragonslayer of all. I heared, he died in a battle with an ancient dragon lord.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("A bloody place with a bloody history. I wonder if it realy drove people mad or if it just attracted those already disbalanced in their minds.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you ham or meat. Dragon steaks are out. <giggle>");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I can offer you ham or meat.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
