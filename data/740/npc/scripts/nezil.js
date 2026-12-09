import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Nezil's lightweight conversation script.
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
      ? `Do you wanna buy one of my high quality watches for ${item.calculateCost()} gold?`
      : `Do you wanna buy ${amount} of my high quality watches for ${item.calculateCost()} gold?`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.tradeSuccess = function(player, item) {

  if(item.getId() === 2006) {
    return "Ok, take it. There is a deposit of 5 gold on the vial.";
  }

  return "Here, catch it!";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Nice joke, pauper!";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Then not.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Ok. Here's your money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you are not having one.";
}

NPCScript.prototype.vialDepositDecline = function() {
  return "Hmm, but please keep our town litter free.";
}

NPCScript.prototype.onFocus = function(player, input) {

  // Only answers when addressed by name
  if(!this.matches(input, "nezil")) {
    this.say(`Uhm, me or my sis', ${player.getName()}?`);
    return null;
  }

  this.say(`Hiho ${player.getName()}, Nezil at your service.`);

}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Nezil Whetstone, son of Fire, of the Savage Axes. I and my sis' Bezil are selling stuff, ye' know?");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("We sell equipment of all kinds. Is there anything you need?");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will give you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods")) {
      this.say("We sell shovels, picks, scythes, bags, ropes, backpacks, cups, scrolls, documents, parchments, and watches. We also sell lightsources.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("We sell torches, candlesticks, candelabra, and oil.");
      continue;
    }
    if(this.matches(input, "bezil")) {
      this.say("She's my sis'.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`I think it's about ${gameServer.world.clock.getTimeString()}. If you'd bought a watch you'd know for sure.`);
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Sorry, visit the Jolly Axeman Tavern for that.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("Let me see ... we have shovels, picks, scythes, bags, ropes, backpacks, scrolls, documents, parchments, watches, fishing rods and some lightsources.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.onBusy = function(player, input) {

  if(!this.matches(input, "nezil")) {
    this.say(`Uhm, me or my sis', ${player.getName()}?`);
    return;
  }

  this.say(`Hey ${player.getName()}, I am busy. Stand in line.`);

}

export { NPCScript };
