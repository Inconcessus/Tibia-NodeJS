import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Thomas's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Feel welcome, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Thomas.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Selling spellbooks, notebooks, scrolls, documents, parchments, inkwells, and the like.");
      continue;
    }
    if(this.matches(input, "time") || this.matches(input, "excalibug")) {
      this.say("No idea.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Know nothing interesting about him.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Ask in the castle.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Only heard of him.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "carlin")) {
      this.say("Never been there.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Like it here best.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("This town.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Nothing interesting.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("Selling scrolls, documents, parchments, spellbooks, books, and inkwells.");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("I offer different kind of books: brown, black and small books. Which book do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Don't be that impatient, ${player.getName()}. Wait a moment!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
