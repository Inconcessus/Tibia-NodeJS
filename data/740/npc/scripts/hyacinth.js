import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hyacinth's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: empty-vial buyback
Object.assign(NPCScript.prototype, VialBuyback.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here you are. There is a deposit of 5 gold on the vial.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, traveller ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("May Crunor bless you.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Hyacinth.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a druid and healer, a follower of Crunor.");
      continue;
    }
    if(this.matches(input, "cipfried")) {
      this.say("His healing powers equal even mine.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thanks to the gods, I am fine.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I just sell some revitalizing life fluids.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time does not matter to me.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I can only sell life fluids, ask Cipfried for further help.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Most of the so called monsters of this isle are just creatures of the gods. On the mainland there are some beasts that truly are monstrous.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("The dungeons are dangerous for unexperienced adventurers.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("I rarely visit the town.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("As far as I know there is a library in the village. Teach yourself about the gods.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I don't care about kings, queens, and the like.");
      continue;
    }
    if(this.matches(input, "obi")) {
      this.say("A greedy and annoying person as most people are.");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("He has some inner devils that torture him.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("A man of the sword.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("I never talked to her longer.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I don't care much about weapons.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I am one of the few magic users on this isle. But I sense a follower of the dark path of magic hiding somewhere in the depths of the dungeons.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I can't teach you magic. On the mainland you will learn your spells soon enough.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It is shaped by the will of the gods, so we don't have to question it.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
