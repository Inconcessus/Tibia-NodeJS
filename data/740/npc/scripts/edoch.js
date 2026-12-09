import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Edoch's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Daraman's blessings, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings, traveller.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Edoch Ibn Ibrach.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am nothing but a humble fletcher. I am selling bows, crossbows, and ammunition. Do you need any of these?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "fletcher")) {
      this.say("I am nothing but a humble fletcher. I am selling bows, crossbows, and ammunition. Do you need any of these?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("You surely can buy a watch somewhere on this bazaar.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is vast and dangerous. Better prepare yourself with a bow before you travel out there.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I was there once to learn about their ways. Needless to say I was horrified and returned to Darashia as soon as possible.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "goods")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "ammo") || this.matches(input, "ammunition")) {
      this.say("Do you need arrows for a bow, or bolts for a crossbow?");
      continue;
    }
    if(this.matches(input, "sell", "bow")) {
      this.say("I don't buy used bows.");
      continue;
    }
    if(this.matches(input, "sell", "crossbow")) {
      this.say("I don't buy used crossbows.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
