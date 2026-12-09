import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Fenech's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May enlightenment be your path.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "offer")) {
      this.say("I sell blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Fenech.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Buy a watch on the bazar.");
      continue;
    }
    if(this.matches(input, "temple") || this.matches(input, "arena") || this.matches(input, "palace")) {
      this.say("Ask the guards for locations.");
      continue;
    }
    if(this.matches(input, "arkhothep")) {
      this.say("Praised may he be.");
      continue;
    }
    if(this.matches(input, "ashmunrah")) {
      this.say("I don't know. Read some books.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Scarabs are dangerous. Stay away from them like I do.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I know only Ankrahmun. What else could there be?");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes") || this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("I don't know any foreign places or races.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This is our land.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("Its somewhere in the north as far as I know.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("I am not a studied person. Ask someone else.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Its my home and all I know.");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "akh", "rah", "uthun")) {
      this.say("Ask the priest in the temple.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
