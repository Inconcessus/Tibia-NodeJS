import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Obi's lightweight conversation script.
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
  this.say(`Hello, hello, ${player.getName()}! Please come in, look, and buy!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye, bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, I am fine. I'm so glad to have you here as my customer.");
      continue;
    }
    if(this.matches(input, "selling")) {
      this.say("I sell much, much indeed. Just read the blackboards for my awesome wares or just ask me.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a merchant, just a humble merchant. What can I do for you?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Obi, just Obi, the honest merchant. Do you want to buy something?");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell stuff to prices that low, that all other merchants would mock at my stupidity.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("If you want to challenge the monsters, you need some weapons and armor I sell. You need them definitely!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("If you want to explore the dungeons, you have to equip yourself with the vital stuff I am selling. It's vital in the deepest sense of the word.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Oh, our sewer system is very primitive; so primitive it's overrun by rats. But the stuff I sell is safe from them. Do you want to buy some of it?");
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
      this.say("I sell much, much indeed. Just read the blackboards for my awesome wares or just ask me.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is about ${gameServer.world.clock.getTimeString()}. Yes, ${gameServer.world.clock.getTimeString()}. I am so sorry, I have no watches to sell. Do you want to buy something else?`);
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The king encouraged salesmen to travel here, but only I dared to take the risk, and a risk it was!");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("He is the head of the local academy. I encouraged him to sponsor you guy, but no one listens to Obi, no one listens to me, as usually.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("I don't like him, I dislike him deeply. He is so greedy that he doesn't want to share his profit from life fluids.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("What a hero, what a hero.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("She is beautiful, very, very beautiful. I hope I can impress her in some way.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("This guy does not understand that he should entrust me with the foodbusiness, too. He really should do that and have more time for his farm.");
      continue;
    }
    if(this.matches(input, "bug")) {
      this.say("Bugs plague this isle, but my wares are bugfree, totally bugfree.");
      continue;
    }
    if(this.matches(input, "stuff")) {
      this.say("I sell equipment of all kinds, all kind available on this isle. Just ask me about my wares if you are interested.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("One day I will return to the continent as a rich, a very rich man!");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("My good old cousin Sam. Oh, how I miss him, how I miss him.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Oh, Thais, I'll be back, I'll be back one day.");
      continue;
    }
    if(this.matches(input, "wares") || this.matches(input, "offer")) {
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
      this.say("I am sorry, we are out of pick axes. I heard that old greedy Al Dee has some but he will charge a fortune.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please stand in line ${player.getName()}. I'll be with you in a moment.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
