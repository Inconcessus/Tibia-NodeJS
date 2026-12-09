import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Alexander's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hi there ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("See you.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I trade with blank runes and other magic items.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling blank runes, life rings and crystal balls.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Alexander.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king has not much interest in magic items as far as I know.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("The army uses weapons and armor rather then items of magic.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A hero has to be well prepared to face this threat.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Ah, I would trade a fortune for this fabulous item.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I am glad the king founded this academy far away from the mundane troubles of Thais");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is filled with wonderous places and items.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I heard it's a city of druids.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("In our town, science and arts are thriving.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Ask for news and rumors in the tavern.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm selling blank runes, life rings and crystal balls.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
