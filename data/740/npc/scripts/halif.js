import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Halif's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, item) {

  if(item.getId() === WATCH) {
    let amount = item.getAmount();
    return amount === 1
      ? `Do you want to buy one of my high quality watches for ${item.calculateCost()} gold?`
      : `Do you want to buy ${amount} of my high quality watches for ${item.calculateCost()} gold?`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "I hope it will serve you well, my prized customer.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "My twelve starving children don't allow me to sell it for less, o grandmaster of haggling.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "What a pity.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "I hardly can explain my wife I gave you that much money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you own none.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings ${player.getName()}, you child of wealth and generousity. What wise decision to buy my wares.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye, may Daraman bless your travels.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Halif Ibn Onor, known as Halif the honest.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Oh, I guess your cleverness already made the profession of the humble equipment tradesman obvious to you.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell shovels, picks, scythes, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, watches and fishing rods. Of course, I sell lightsources, too.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("I sell torches, candlesticks, candelabras, and oil, o seeker of enlightment.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I would love to tell you the time, but I can not make the watchmaker's kids starve as a gazelle in the heart of the desert.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("I am deeply sorry but you have to look for that elsewhere.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell shovels, picks, scythes, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, watches, fishing rods. Of course, I sell lightsources, too.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, please could you wait a moment until I finish this deal.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
