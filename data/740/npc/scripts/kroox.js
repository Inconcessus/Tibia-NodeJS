import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { MEASUREMENT, POSTMAN } from "#data/player-storage/quests/postman.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kroox's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here, you take it.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "No, no, you do not hold enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "I think you will buy it another time.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You not have one.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "Maybe you sell it next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to Kroox Quality Armor, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. Come back soon.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Kroox Shieldbearer, son of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell best armor in land. My armor save you life. Better buy much.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I offer armor, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "measurements")) {
      if(POSTMAN.hasLokurReferral(player) && !POSTMAN.hasMeasurement(player, MEASUREMENT.KROOX)) {
        this.say("Hm, well I guess its ok to tell you ... <tells you about Lokurs measurements>");
        POSTMAN.recordMeasurement(player, MEASUREMENT.KROOX);
      } else {
        this.say("UH? No clue what you are talking about, jawoll.");
      }
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("I sell best armor in land. My armor save you life. Better buy much.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} now.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy all kinds of armor. Dwarfish are the best, jawoll!");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("We are proud fellows.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("You not be afraid, here you be save.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Much fun you can have in dungeons. Much battle and much gold, jawoll!");
      continue;
    }
    if(this.matches(input, "mines")) {
      this.say("Foreigners not welcome in mines. An evil basilisk rob our deeper mines.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("I you thank, too.");
      continue;
    }
    if(this.matches(input, "you", "buy")) {
      this.say("You want sell any armor?");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What you need? I sell armor, helmets, shields, and legs.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Ask in the shop next tunnel about that.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I sell chain helmets, brass helmets, iron helmets, and steel helmets. What you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I sell chain armor, brass armor, and plate armor. What you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I sell steel shields, dwarven shields, brass shields, and plate shields. What you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs, and brass legs. What you need?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`You next ${player.getName()}, jawoll!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
