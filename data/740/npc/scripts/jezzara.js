import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Jezzara's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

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
      this.say("I sell food of various kinds.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Jezzara.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("You can buy watches here in the markethall.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple can be found in the northeast of the city.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The pharaoh is our godking and the founder of our religion.");
      continue;
    }
    if(this.matches(input, "oldpharaoh")) {
      this.say("He was entombed in undead state. It is said that this will finally teach him to to strive for ascension.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("I am not afraid of something that attacks only my physical form. But they stay away from the city anyway.");
      continue;
    }
    if(this.matches(input, "chosen")) {
      this.say("The chosen are those who are granted undeath after a life of service to the pharaoh.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world can be a dangerous place for the whole of the Akh'rah Uthun.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("The cities of the Tibian continent have little contact with us.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("Dwarves are not really fond of the endless sands of the desert. I must say I can't blame them for it.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves don't like this land too much so we have little contact with them.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This continent is very diverse. There are deserts and mountains as well as a large jungle region.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("We are usually not allowed to travel that far without explicit permission, so we know this city mostly from the tales of travellers.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("I know little of his teachings. The priests say his conclusions were inconsequent.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("This city is a safe haven that gives shelter from the dangers of the desert.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("The priests teach that mortality is a curse. I find it hard to understand but the priests will know best.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("As far as I understand the gods worshipped by other nations are nothing but imposters.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Ascension is difficult to achive. Too difficult to achieve as long as you are still alive.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("Well its just the Akh, the Rah and the Unthun.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("That is the body.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Those who follow the pharaoh might become undead one day.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is the spiritual part of a being.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is the sentient part of all living things.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("The priests say we are to be mourned while we are still alive.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("Sometimes spectacular battles are fought in the local arena.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace is where the mighty pharaoh resides.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer") || this.matches(input, "food")) {
      this.say("I can offer you meat, ham, salmon, fish, fruits and vegetables.");
      continue;
    }
    if(this.matches(input, "fruit")) {
      this.say("I have oranges, bananas, grapes, pumpkins and melons. What do you want?");
      continue;
    }
    if(this.matches(input, "vegetable")) {
      this.say("I have carrots and tomatoes. What do you want?");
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
