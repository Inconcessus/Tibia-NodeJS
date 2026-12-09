import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dabui's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("Daraman's blessings!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Daraman's blessings!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("The evil of Drefia is strong in these days.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am on guard and my soul is strong.");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy")) {
      this.say("Go to the bazaar in the middle of the town.");
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "leader")) {
      this.say("Our leader is enlightened by Daraman, thrice praised be his name!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a protector of the people of Darashia.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("This information is confidential.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("The ancient prophet brought our people here from a place long forgotten.");
      continue;
    }
    if(this.matches(input, "pilgrim")) {
      this.say("Darama led his people on a pilgrimage to the holy lands of Darama to escape temptations and distractions.");
      continue;
    }
    if(this.matches(input, "necromancer")) {
      this.say("It's said they fled from the corrupted continent of the thaian empire after losing some battles.");
      continue;
    }
    if(this.matches(input, "city") || this.matches(input, "darashia")) {
      this.say("This city is lovely Darashia, pearl of Darama.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("Darashia is the heart of Darama. In the northeast, across the Devourer, there is the dark pyramid. In the west, across the Plague Spike, are the cursed ruins of Drefia.");
      continue;
    }
    if(this.matches(input, "plague", "spike")) {
      this.say("Mountain of Poison, Scorpions Rock, it's known by many names. It's to the west of Darashia.");
      continue;
    }
    if(this.matches(input, "devourer")) {
      this.say("The great desert devoured many of the first pilgrims. We learned the ways of the devourer and thus conquered it.");
      continue;
    }
    if(this.matches(input, "pyramid")) {
      this.say("The minotaurs took shelter in the ancient pyramid, which our people avoid for the dark powers that might be present there.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("The ruins of Drefia in the far west are the hideout of the vile necromancer cult that once corrupted this city.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("I am busy!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
