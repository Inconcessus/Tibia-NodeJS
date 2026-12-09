import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Mehkesh's lightweight conversation script.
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

NPCScript.prototype.onFocus = function() {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("May enlightenment be your path.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am a trader. I sell potions brewed by the foremost alchemists of the land.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling life and mana fluids.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Mehkesh.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "time")) {
      this.say("Time is but one of the hardships our mortal flesh has to endure.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple spreads the word of our wise pharaoh.");
      continue;
    }
    if(this.matches(input, "pharaoh") || this.matches(input, "arkhothep")) {
      this.say("The pharaoh alone has achieved godhood. But in his infinite mercy he chose to stay with his people to offer them guidance.");
      continue;
    }
    if(this.matches(input, "ashmunrah")) {
      this.say("Even though his merciful son offered him undeath I doubt the old pharaoh will ever find his way to ascension.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The scarabs are more then just enormous insects. They are keepers of ancient secrets.");
      continue;
    }
    if(this.matches(input, "chosen")) {
      this.say("If we serve the pharaoh during our life time he might allow us to serve him in undeath. Only then can truly start our search for ascension.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("One day our world will be freed from the false gods and accept the guidance of our pharaoh.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("Those citys are only pawns of the false gods and their misguided priests.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("The dwarves should know better then to praise the mortal essence of the elements.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves are foolish and their obsession with life damns them to eternal death.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("These are the lands of old secrets where the mortals will be shown the true revelations.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("A city of misguided fools.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("The prophet caught a glimpse of ascension, but he did not understand it.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("This city will remain as an eternal testament of our immortal pharaoh's power.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Only if we leave our mortality behind can we achieve salvation and ascension.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("The false gods use our mortal flesh to enslave us.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Ascension is a difficult process. As long as we are mortal we are too distracted to even think about it.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("The Akh'rah Uthun is the union of that which once was separate.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("Our Akh is our mortal flesh until it is replaced with something better - with an undead body.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is the victory over the weaknesses of mortal flesh.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is our essence. The divine part in all of us.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is the knowledge we gather in the course of time.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("We are so pathetic in our mortality.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("The arena is a challenge for every skilled fighter.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("You can find the palace to the east of this market hall.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm selling life and mana fluids.");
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
