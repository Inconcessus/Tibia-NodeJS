import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bashira's lightweight conversation script.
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

  if(item.getId() === 2006) {
    return "Here it is. There is a deposit of 5 gold on the vial.";
  }

  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You don't have so much money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Then not.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Ok. Here's your money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you don't have one.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "job")) {
      this.say("I sell various equipment and buy some stuff.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods")) {
      this.say("I sell shovels, picks, scythes, bags, ropes, backpacks, plates, cups, scrolls, parchments, documents, watches, various sources of light, fishing rods.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("I sell torches, candelabra, and oil.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Bashira Darkmark.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin has some capable fighters, allthough they lack the grace of an elf.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The people of thais boast about their mighty kingdom, but eventually their short lives will doom everything they buld.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Their merchants have no patience and all to fast they loose their masks of friedlyness.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("His presence here is a waste of space and talking to or even about him a waste of time.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("He is quite amusing for a human.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("That's our race.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("They have some talent in mining and smithing.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("They have nothing to give us.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("They are lazy and clumsy. We should use dwarfs instead.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("Their magic is almost as impressive as their egos.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("Without us and our tools nothing would work in this town.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("Useless leafeaters.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("They left; perhaps we should do that, too.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("A stupid Cenath-myth.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He may scare the treedwellers or the big-mouthes above, but not the Kuridai.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("One god of many. They are all alike and of no use.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Buy a watch.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("I am not dealing with food.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I have shovels, picks, scythes, bags, ropes, backpacks, plates, scrolls, watches, some lightsources, and other stuff.");
      continue;
    }
    if(this.matches(input, "stuff")) {
      this.say("Water hoses, pitchforks, presents, buckets, bottles, and the like.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait one moment, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
