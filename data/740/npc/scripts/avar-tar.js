import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Avar Tar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, traveler ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("See you later.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Avar Tar, slayer of monsters, saviour of princesses, and defender of the weak.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a professional hero.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus") || this.matches(input, "quest")) {
      this.say("I am on a quest for the Thaian king ... as usual, of course.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Where the army fails a hero like me is needed.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I fought him serveral times, sometimes he killed me, sometimes I killed him, I would say we are even right now, but I am getting better and more powerful each day.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am sure it's hidden in a vault of the Nightmare Knights beneath the Plains of Havoc. I plan an expedition to go there and rout out the Ruthless Seven, but I have to save the world first.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("If I had the time I would restore peace in this once proud city, but there's too much to do before I can start that quest.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I've seen it all and done it all ... at least twice.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I saved the women there once or twice.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("There is a great evil lurking beneath this isle ... and beneath the Plains of Havoc and in the ancient necropolis and beneath the Ghostlands ... well everywhere basically.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Only one chat at the same time, sorry.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
