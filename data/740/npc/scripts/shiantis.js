import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const EMPTY_VIAL = 2006;
const WATCH = 2036;

// The furniture she sells sits on the trade topic every furniture seller shares
const FURNITURE_WARES = [ 1845, 1848, 1851, 1852, 1853, 1854, 1877, 2093 ];

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Shiantis's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: empty-vial buyback
Object.assign(NPCScript.prototype, VialBuyback.prototype);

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

  if(item.getId() === EMPTY_VIAL) {
    return "Ok, take it. There is a deposit of 5 gold on the vial.";
  }

  return Trader.prototype.tradeSuccess.call(this, player, item);
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  if(item.getId() === EMPTY_VIAL) {
    return "That's not funny!";
  }

  return "Come back, when you have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {

  if(item.getId() === EMPTY_VIAL) {
    return "Then not.";
  }

  if(FURNITURE_WARES.includes(item.getId())) {
    return "Hmm, but I'm sure, it would fit nicely into your house.";
  }

  return "Hmm, but next time.";
}

NPCScript.prototype.vialDepositDecline = function() {
  return "Hmm, but please keep our town litter free.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}. What is your need today?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am selling several kinds of equipment and decoration. What is your need?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Shiantis.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I won't tell you for free, but maybe you want to buy a watch?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I would love to see the royal taxes lowered.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("I would love to see the royal taxes lowered.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I think it's needed for protection. We pay enough taxes for this.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Ferumbras dolls were not the saleshit we expected. Sold all stock to a strange guy who bought a bunch of needles, too.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Sorry, we run out of stock. I expect another load of wodden excalibug simulacra to arrive next week.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will give you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "news") || this.matches(input, "tax")) {
      this.say("I heard the merchants will petition the king to lower the taxes.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("As you can see, our inventory is large, just have a look.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("At this booth we sell containers, decoration, illumination, paperware, footballs, and watches.");
      continue;
    }
    if(this.matches(input, "containers")) {
      this.say("In that department we offer bags, backpacks, and present boxes.");
      continue;
    }
    if(this.matches(input, "illumination")) {
      this.say("In that department we offer torches, candlesticks, candelabra, oil and coal basins.");
      continue;
    }
    if(this.matches(input, "paperware")) {
      this.say("In that department we offer scrolls, documents, parchments, and books.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "fluid")) {
      this.say("You will have to visit that spooky magic market for that stuff.");
      continue;
    }
    if(this.matches(input, "decoration")) {
      this.say("I can offer water pipes, pendulum clock, telescopes, table lamps, rocking horses, globes and birdcages. I also sell wall hangings.");
      continue;
    }
    if(this.matches(input, "wall", "hangings")) {
      this.say("I can offer mirrors, paintings and cuckoo clocks.");
      continue;
    }
    if(this.matches(input, "painting")) {
      this.say("Would you like a landscape, a portrait or a still life. What is your choice?");
      continue;
    }
    if(this.matches(input, "mirror")) {
      this.say("I sell round mirrors, oval mirrors and edged mirrors. Which one might it be?");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("I offer different kind of books: brown, black and small books. Which book do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Excuse me, ${player.getName()}, I am already talking to another customer. Wait just a moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
