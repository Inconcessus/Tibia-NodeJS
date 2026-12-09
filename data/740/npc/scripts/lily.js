import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const BLUEBERRY = 2677;
const BLUEBERRY_LOT = 5;
const BLUEBERRY_PRICE = 1;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lily's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Lily is a trader
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, request) {
  if(request.getAmount() === 1) {
    return `Do you want to buy an antidote rune for ${request.calculateCost()} gold?`;
  }
  return `Do you want to buy ${request.getAmount()} antidote runes for ${request.calculateCost()} gold?`;
}

NPCScript.prototype.tradeDecline = function(player, request) {
  return "As you wish.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, request) {
  return "Sorry, you don't have enough gold.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Take care.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {

    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("Very well. Thank you.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I only sell my antidote runes and I'll be happy to buy some blueberries from you.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a druid, bound to the spirit of nature. I'm selling antidote runes that help against poison. Oh, and I buy blueberries, of course.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Lily.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("Hyacinth lives in the forest. He's never in town so I don't know him very well.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is about ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I can sell you an antidote rune. It's against the poison of so many dangerous creatures.");
      continue;
    }
    if(this.matches(input, "monster") || this.matches(input, "creature") || this.matches(input, "poison")) {
      this.say("Many monsters are poisonous. Don't let them bite you or you will need one of my antidote runes.");
      continue;
    }
    if(this.matches(input, "life", "fluid")) {
      this.say("I'm sorry, but Hyacinth is the only one on Rookgaard who knows how to brew life fluids.");
      continue;
    }
    if(this.matches(input, "sell", "blueberry") || this.matches(input, "sell", "blueberries") || this.matches(input, "sell", "berry") || this.matches(input, "sell", "berries")) {
      this.say(`Do you want to sell ${BLUEBERRY_LOT} blueberries for ${BLUEBERRY_PRICE} gold?`);
      return this.blueberryState;
    }

  }

}

NPCScript.prototype.blueberryState = function*({ player }) {

  /*
   * NPCScript.blueberryState
   * She buys her blueberries by the handful, and not one berry fewer
   */

  if(!this.isConfirmation(yield)) {
    this.say("As you wish.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, BLUEBERRY, BLUEBERRY_LOT)) {
    this.say(`Oh, I'm sorry. I'm not buying less than ${BLUEBERRY_LOT} blueberries.`);
    return this.baseState;
  }

  gameServer.world.exchangeSystem.giveGold(player, BLUEBERRY_PRICE);
  this.say("Fine! Here's your gold.");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment, ${player.getName()}. I'll be with you in no time.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
