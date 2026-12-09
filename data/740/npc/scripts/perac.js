import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Perac's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("Oh, please come in. What do you need?");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Perac, fletcher and marksman extraordinaire.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the fletcher of Carlin. I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "marksman")) {
      this.say("I am a paladin and the best marksman in the land.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't bother me. Go and buy a watch.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("I was there ... once. I got out before the illusions drove me mad. Better stay out of that area!");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "goods")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "ammo") || this.matches(input, "ammunition")) {
      this.say("Do you need arrows for a bow or bolts for a crossbow?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Sorry, I am already talking to a customer.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
