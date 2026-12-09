import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Romella's lightweight conversation script.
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
  this.say(`I welcome thee, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Goodbye and please bring more gold next time <chuckles>. I mean, it would be nice to see you again.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Romella, and I will be serving you today.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am Romella, and I will be serving you today.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("The weapons we sell are all help you need.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell several weapons.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I am Romella, and I will be serving you today.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The only royal thing we feel here is the royal tax.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Our warehouse is the main supplier of the local garrison.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Make sure to buy some extra weapons before facing that one.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I heard the amazons are after it.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("It says the amazons are looking for a certain magical weapon in this area.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("I wonder how they finance themselves. I bet they are secretly trading in some strange stuff.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Just buy enough weapons and you don't have to fear them.");
      continue;
    }
    if(this.matches(input, "swamp")) {
      this.say("Don't go exploring without weapons. Especially you'll need a machete.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell several weapons.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have hand axes, axes, spears, maces, battle hammers, swords, rapiers, daggers, sabres, and machetes. What's your choice?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just one more moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
