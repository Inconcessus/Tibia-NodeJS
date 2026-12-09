import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Abran Ironeye's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hail, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("You are dismissed.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Abran Ironeye.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a busy man. I run the Ironhouse.");
      continue;
    }
    if(this.matches(input, "ironhouse")) {
      this.say("What do you think? Here weapons and armor are forged, repaired, and sold.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("You should know that on your own!");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I would like to see a true warrior-king in Thais... like in the old days. But who knows, perhaps one day the tides of fate will bring such a man to power. Who knows...");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Such a great tool wasted for garrison duties, a shame.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Quite a challenge, but his bets for power were made without the finesse of a true warrior.");
      continue;
    }
    if(this.matches(input, "finesse")) {
      this.say("I won't give away my tricks, learn your own.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("If someone would bring me that weapon I could reshape the realm... and reward this hero beyond his dreams.");
      continue;
    }
    if(this.matches(input, "ironeye")) {
      this.say("I don't care if you like it or not. Stop staring at it!");
      continue;
    }
    if(this.matches(input, "teddy")) {
      this.say("I don't know anything about a teddy... and if you are smart you shouldn't either...");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais has outlived its usefulness since years. Its star is sinking.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is ready for a significant change.");
      continue;
    }
    if(this.matches(input, "warehouse")) {
      this.say("My Ironhouse is more than a warehouse.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Their independence is a proof for the weakness of Thais.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("In Venore nothing comes for free and you could not afford my 'news'.");
      continue;
    }
    if(this.matches(input, "tax")) {
      this.say("The taxing keeps the Thaian kingdom alive, but it also might break its neck one day.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("As a man that grows up needs no mommy, a warrior has to outgrow his need for gods.");
      continue;
    }
    if(this.matches(input, "privilege")) {
      this.say("Venore's privileges are hard earned.");
      continue;
    }
    if(this.matches(input, "gambling")) {
      this.say("I trust only in skill, not luck.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Stand still and wait!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("HEY! I did not dismiss you!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("HEY! I did not dismiss you!");
}

export { NPCScript };
