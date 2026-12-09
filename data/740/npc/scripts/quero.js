import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Quero's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! Can I help you?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I make instruments and sometimes I'm wandering through the lands of Tibia as a bard.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Quero.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't know what time it is.");
      continue;
    }
    if(this.matches(input, "music")) {
      this.say("I love the music of the elves.");
      continue;
    }
    if(this.matches(input, "elf")) {
      this.say("They live in the northeast of Tibia.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("They live in the northeast of Tibia.");
      continue;
    }
    if(this.matches(input, "bard")) {
      this.say("Selling instruments isn't enough to live on and I love music. That's why I wander through the lands from time to time.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He's nice.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "instrument")) {
      this.say("You can buy a lyre, lute, drum, and simple fanfare.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, I am already talking to someone, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
