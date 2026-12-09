import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Humgolf's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here you are.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You don't have one.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Then not.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.onFocus = function(player) {
  this.say(`${player.getName()}, good day .. or night, whatever.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "buy", "rotworm")) {
      this.say("Do you want to buy a rotworm?");
      return this.rotwormState;
    }
    if(this.matches(input, "job")) {
      this.say("I am chief rotwormtamer of Kazordoon. I sell rotworms and buy meat and tasty, fresh rats for my worms.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Humgolf Molesight, Son of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("More nice beneath this noisy green surface.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("I like the mines best.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("The mountain seems tasty as far as my worms are concerned.");
      continue;
    }
    if(this.matches(input, "worms")) {
      this.say("They are so cute and so intelligent.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("They are not cute and not intelligent.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("They are even more stupid and ugly than minotaurs.");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("They are stupid and ugly.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("They are not worth to be mentioned.");
      continue;
    }
    if(this.matches(input, "geomancer")) {
      this.say("They have an understanding of worms.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The worm does not care about gods, why should I?");
      continue;
    }
    if(this.matches(input, "earth")) {
      this.say("Home of the worms, home of my people, too.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("Where earth is giving, fire is taking. That's the way of the elements.");
      continue;
    }
    if(this.matches(input, "drilling", "licence") || this.matches(input, "007")) {
      this.say("I am not allowed to sell worms to people without a formular 007 licence to drill or a 0815 artist licence.");
      continue;
    }
    if(this.matches(input, "0815") || this.matches(input, "artist", "licence")) {
      this.say("It's a special licence for artists. It was only used once as I sold a white worm to Frietsiek and Yor.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Can't say I like it much.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Only a rotting plant is a good plant.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Many noisy pepole down here are scaring my worms.");
      continue;
    }
    if(this.matches(input, "kroox")) {
      this.say("Poor guy, has lost his drilling licence for drinking.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("His tavern is too crowded and too bright for a dwarf with taste like me.");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("Don't like the way she looks at my worms.");
      continue;
    }
    if(this.matches(input, "bezil") || this.matches(input, "nezil")) {
      this.say("Always chatting. How can someone talk that much?");
      continue;
    }
    if(this.matches(input, "uzgod")) {
      this.say("We are trading now and then. Fine dwarf he is.");
      continue;
    }
    if(this.matches(input, "etzel")) {
      this.say("Does a worm need spells to work his kind of magic? I do neither.");
      continue;
    }
    if(this.matches(input, "motos") || this.matches(input, "general")) {
      this.say("That guy is a monster! I despise rotwormkillers.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("If he'd live today he'd be a rotwormtamer like me.");
      continue;
    }
    if(this.matches(input, "duria")) {
      this.say("Thinks she's to good to talk to rotwormtamers.");
      continue;
    }
    if(this.matches(input, "emperor") || this.matches(input, "kruzak")) {
      this.say("The emperor should spend more money on rotworm husbandry.");
      continue;
    }
    if(this.matches(input, "pyromancer")) {
      this.say("Hotheads.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("GO AWAY! I heard they think of replacing worms with machines. That is an OUTRAGE!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("They should remember old dwarfish rotworm tactics. Think like a worm and the battle is almost won.");
      continue;
    }
    if(this.matches(input, "colossus")) {
      this.say("Never was up there to look at it.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A true enemy of the worms.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Silly fairy tale.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Who needs news if the old things are still good enough?");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Unwormish creatures they are.");
      continue;
    }
    if(this.matches(input, "stone", "golem")) {
      this.say("Too hard to be gnawed away by even the finest worm.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am here to help the worms, not the fools.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("What by the worm are you talking about?");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("Gold is one of the things my worms can unearth.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("If you own a good worm you need nothing else.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time does not matter to a dwarf who understands the ways of the worm.");
      continue;
    }
    if(this.matches(input, "sell", "fish")) {
      this.say("Go away with that waterthing!");
      continue;
    }

  }

}

NPCScript.prototype.rotwormState = function*() {

  if((yield) === "yes") {
    this.say("Hey, you don't own a drilling licence. No deal!");
  } else {
    this.say("You will regret that.");
  }

  return this.baseState;
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}. We talk later if you insist.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Bye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Bye.");
}

export { NPCScript };
