import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sarina's lightweight conversation script.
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

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, please come in, ${player.getName()}. What can I do for you?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Sarina. I am selling everything the adventurer needs.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell shovels, picks, scythes, fishing rods, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, footballs, and watches. I also sell means of illumination.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("I sell shovels, picks, scythes, fishing rods, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, footballs, and watches. I also sell means of illumination.");
      continue;
    }
    if(this.matches(input, "illumination")) {
      this.say("I sell torches, candlesticks, candelabra, and oil.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am selling equipment of all kinds. Do you need anything?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}. Maybe you want to buy a watch?`);
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Sorry, I don't sell food.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("Since the druids sealed that placed with their magic, rarely anyone was there. Perhaps whatever haunted that place is long gone, who knows.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell shovels, picks, scythes, fishing rods, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, footballs, and watches. I also sell means of illumination.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am talking to a customer. Please stand in line.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
