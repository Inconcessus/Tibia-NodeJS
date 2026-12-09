import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gorn's lightweight conversation script.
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
  this.say(`Oh, please come in, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Gorn. My goods are known all over Tibia.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am selling equipment of all kinds. Do you need anything?");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods")) {
      this.say("My inventory is large, just have a look at the blackboards.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}. Maybe you want to buy a watch?`);
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("If you are looking for food, go to Frodo's Hut.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king supports Tibia's economy a lot.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He advices newcomers to buy at my store. I love that guy!");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("That's a pretty one.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("I hardly know him.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Armies are too hierarchical for my taste.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("We had a clash or two in the old days.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("I don't like titles.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Strong as an ox, could armwrestle a minotaur, I bet.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("Frodo is a jolly fellow.");
      continue;
    }
    if(this.matches(input, "elane") || this.matches(input, "paladin")) {
      this.say("Elane is the leader of the paladin guild.");
      continue;
    }
    if(this.matches(input, "muriel") || this.matches(input, "sorcerer")) {
      this.say("You can find Muriel in the sorcerer guild.");
      continue;
    }
    if(this.matches(input, "gregor") || this.matches(input, "knight")) {
      this.say("Even the strong knights need my equipment on their travels though Tibia.");
      continue;
    }
    if(this.matches(input, "marvik") || this.matches(input, "druid")) {
      this.say("These druids are nice people, you will find them in the east of the town.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Bah! Go away with this bozoguy.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("Old Baxter was a rowdy, once. In our youth we shared some adventures and women.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("This Oswald has not enough to work and too much time to spread rumours.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("I hardly know the McRonalds.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Never heared that name.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I would pay thousands of gold coins for this weapon.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Taxes will increase soon, so buy as much as you can right now.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("My inventory is large, just have a look at the blackboards.");
      continue;
    }
    if(this.matches(input, "ammunition") || this.matches(input, "bow") || this.matches(input, "crossbow") || this.matches(input, "arrow") || this.matches(input, "bolt")) {
      this.say("Galuna sells them now in her own shop. Go and ask her about that.");
      continue;
    }
    if(this.matches(input, "galuna")) {
      this.say("In the past she delivered me with all the bows and arrows. She has now her own shop at the paladin guild.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Magic? Ask a sorcerer or druid about that.");
      continue;
    }
    if(this.matches(input, "fluid")) {
      this.say("Find the magic shop.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("He owns the magic shop here. But be aware: The prices are enormous.");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("I offer different kind of books: brown, black and small books. Which book do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am already talking to a customer. Wait a moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
