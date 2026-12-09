import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sylvester's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE KING!");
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
      this.say("Look for the Hard Rock Tavern to learn the latest news.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("That's classified information!");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy")) {
      this.say("Ask the merchants of the city. There are more then enough.");
      continue;
    }
    if(this.matches(input, "tibianus") || this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("Tibianus III is our beloved king!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a protector of the people of Venore.");
      continue;
    }
    if(this.matches(input, "red", "guard")) {
      this.say("We of the red guard are the special forces and town guards.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("Only the best of the best serve as silver guards.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard") || this.matches(input, "secret", "police")) {
      this.say("This information is confidential.");
      continue;
    }
    if(this.matches(input, "battlegroups")) {
      this.say("I doubt you have the security clearance to ask that.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is in Thais, the crown of the kingdom.");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("They are our rolemodells.");
      continue;
    }
    if(this.matches(input, "knights", "of", "noodles")) {
      this.say("Every guard dreams of becoming one of them one day.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("This city, a member of the Thaian kingdom, is under the protection of the Thaian army.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The harbour is to the north, the weapon market in the south, the general market to the west, and the bank to the east. You will find other shops and the Hard Rock Tavern in the center.");
      continue;
    }
    if(this.matches(input, "swampel")) {
      this.say("Those elves hide in the swamps and are trying to kill all humans in this area.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("They are the best example for the results of the Carlin madness.");
      continue;
    }
    if(this.matches(input, "swamptroll")) {
      this.say("This hideous creatures are even more ugly than the normal trolls. They are treacherous and use several poisons.");
      continue;
    }
    if(this.matches(input, "swamp")) {
      this.say("The swamp is a dangerous place and full of monsters, not to mention all those swampelves living at shadowthorn, amazons, and swamptrolls.");
      continue;
    }
    if(this.matches(input, "monsters")) {
      this.say("The swamp is full of nasty snakes and there's a dragon breeding ground somewhere in the swamps.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Not now, I am busy!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
