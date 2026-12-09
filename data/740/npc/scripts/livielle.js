import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Livielle's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Merci, 'ere you go.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, but that's not enough money, please count again.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "You should really prefer my fruits over all this fat meat offered elsewhere. They keep you lithe and lissom.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`Bienvenue, ${player.getName()}! My fruits will complete the icing on your cake.`);
  } else {
    this.say(`Ah, 'ello, ${player.getName()}! I can see you're longing for my delicious fruits, chéri.`);
  }
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bon appétit, and come back soon for your daily dose of vitamins!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "fruits")) {
      this.say("I offer you bananas, melons, pumpkins, white mushrooms, oranges, strawberries, and blueberries.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Alors, guess what my job might be, standing 'ere in the middle of all these juicy exotic fruits?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say(player.getSex().isFemale() ? "I'm Livielle Delacroix, madame." : "Moi? Livielle for you, chéri. ");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("Alors, guess what my job might be, standing 'ere in the middle of all these juicy exotic fruits?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Time is ${gameServer.world.clock.getTimeString()} now.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Oh, for sure will my fruits 'elp you driving off all these nasty diseases and strengthen your immune system!");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You're welcome, enjoy.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("What's your favorite flavour today? I offer all sorts of exotic fruits.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Don't push me, don't push me. One after another, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Aww, I don't even deserve a farewell?");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Aww, I don't even deserve a farewell?");
}

export { NPCScript };
