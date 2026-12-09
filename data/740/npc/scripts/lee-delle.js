import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const HONEY_FLOWER = 2103;
const STUDDED_LEGS = 2468;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lee'Delle's lightweight conversation script.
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
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  if(!player.isPremium()) {
    this.say(`I'm sorry ${player.getName()}, but I only serve premium account customers.`);
    return null;
  }

  this.say(`Hello, hello, ${player.getName()}! Please come in, look, and buy!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye, bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Lee'Delle. Do you want to buy something?");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a merchant, so what can I do for you?");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am already helping you by selling stuff.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell weapons, shields, armor, helmets, and equipment. For what do you want to ask?");
      continue;
    }
    if(this.matches(input, "weapons")) {
      this.say("I sell spears, rapiers, sabres, daggers, hand axes, axes, and short swords. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "shields")) {
      this.say("I sell wooden shields and studded shields. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "armors")) {
      this.say("I sell jackets, coats, doublets, leather armor, and leather legs. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "helmets")) {
      this.say("I sell leather helmets, studded helmets, and chain helmets. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "honey", "flower")) {
      if(gameServer.world.exchangeSystem.exchangeItems(player, HONEY_FLOWER, 1, STUDDED_LEGS, 1)) {
        this.say("Oh, thank you so much! Please take this piece of armor as reward.");
      } else {
        this.say("Honey flowers are my favourites <sigh>.");
      }
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine. I'm delighted to welcome you as customer.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? I sell weapons, armor, helmets, shields, and equipment.");
      continue;
    }
    if(this.matches(input, "sell", "club")) {
      this.say("I don't buy this garbage!");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell much. Have a look at the blackboards for my wares or just ask.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is about ${gameServer.world.clock.getTimeString()}. I am so sorry, I have no watches to sell. Do you want to buy something else?`);
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There are plenty of them. Buy here the equipment to kill them and sell their loot afterwards!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("be carefull down there. Make sure you bought enough torches and a rope or you might get lost.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("The sewers are full of rats. They are quite a challenge for inexperienced adventurers.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The king supports our little village very much!");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("He is a great warrior and our protector.");
      continue;
    }
    if(this.matches(input, "bug")) {
      this.say("There are several bugs in the wildernes.");
      continue;
    }
    if(this.matches(input, "stuff")) {
      this.say("I sell equipment of all kinds. Just ask me about the type of wares you are interested in.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The continent is even more exciting than this isle!");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is the capital of the thaian empire.");
      continue;
    }
    if(this.matches(input, "mission") || this.matches(input, "quest") || this.matches(input, "reward")) {
      this.say("I really love flowers. Sadly my favourites, honey flowers are very rare on this isle. If you can find me one, I'll give you a little reward.");
      continue;
    }
    if(this.matches(input, "wares")) {
      this.say("I sell weapons, shields, armor, helmets, and equipment. For what do you want to ask?");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I sell spears, rapiers, sabres, daggers, hand axes, axes, and short swords. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I sell jackets, coats, doublets, leather armor, and leather legs. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I sell leather helmets, studded helmets, and chain helmets. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I sell wooden shields and studded shields. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("I sell torches, bags, scrolls, shovels, picks, backpacks, sickles, scythes, ropes, fishing rods. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "pick")) {
      this.say("Sorry I fear the only picks left on this isle are in the posession of Al Dee.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  if(player.isPremium()) {
    this.say(`Not now, not now, sorry ${player.getName()}. Please wait a moment.`);
  } else {
    this.say(`I'm sorry ${player.getName()}, but I only serve premium account customers.`);
  }
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
