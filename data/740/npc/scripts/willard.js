import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Willard's lightweight conversation script.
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

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings and Banor be with you, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Willard, the smith.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the blacksmith of castle Bloodrock.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Hail to the King! He's our benevolent protector.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Hail to the King! He's our benevolent protector.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I supply them with all they need.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I would be honored if it's one of my blades that one day delivers him his punishment.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Adventurers search for this blade all over the world. Even here.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("A fine city, but I love the peace of Edron more.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It's my dream that one day the whole world will profit from the Thaian governance.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("If the king sees the time is right, he will certainly start a campaign to reclaim what belongs to Thais.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Edron is a fine city to live in.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Rumors are too sinister things that a true warrior would care for them.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? I sell weapons, armors, helmets, and shields.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are weapons, ammunition, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have hand axes, axes, barbarian axes, spears, maces, clerical maces, battle hammers, swords, rapiers, daggers, sabres, bows, and crossbows. What's your choice?");
      continue;
    }
    if(this.matches(input, "ammunition")) {
      this.say("I have arrows for bows and bolts for crossbows. What do you want?");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling leather helmets and chain helmets. What do you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling leather, chain, and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields, steel shields, and viking shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I'm ready soon, ${player.getName()}. Please wait.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
