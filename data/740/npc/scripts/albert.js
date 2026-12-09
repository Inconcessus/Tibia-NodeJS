import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Albert's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking really bad. Sorry, I can't help you.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome in my humble hut, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a healer.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My Name is Albert Fibulanian.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia is a world big enough for everyone. I wish people would realize that.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "edron")) {
      this.say("The sinful city of Thais is a monument of corruption and murder. I am glad I left for Edron and thank the gods every day for this isle.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The gods of good take care of us.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king does much to enhance the life of his people, but he could do more.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "banor")) {
      this.say("I dream of times which see no need for armies or warriors.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The fallen one is a perfect example where evil leads us to.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It's only another instrument of pain and destruction.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I have only news about weather, taxes, and harvests. I heared nothing that might interest a traveller like you.");
      continue;
    }
    if(this.matches(input, "daniel")) {
      this.say("I healed his wounds, but nothing can heal his soul after the betrayal of some of his knightly brethren.");
      continue;
    }
    if(this.matches(input, "kaine")) {
      this.say("Another victim of his own ambitions. I mourn for his soul.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("If you are heavily wounded or poisoned, feel free to return for a healing.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("If you are heavily wounded or poisoned, feel free to return for a healing.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, ${player.getName()}.`);
}

export { NPCScript };
