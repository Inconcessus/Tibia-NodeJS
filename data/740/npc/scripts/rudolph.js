import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rudolph's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Oh, here you are.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Oh, you do not have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Oh, but next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, a customer. Hello ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Oh, good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I'm Rudolph, you know.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Oh, I am a tailor, can't you see?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Oh, the king. What a well dressed man he is.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Oh, the king. What a well dressed man he is.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Oh, such handsome guys and such ugly uniforms.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Oh, dear.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Oh, that thing must be dangerous. One could hurt himself quite badly with it I guess.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Oh, what a lovely city it was once.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Oh, now it's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Oh, there is not much sense for fashion in this world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Oh, these women ... oh, go away.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Oh, what a lovely city it is.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Oh, we tailors learn much, but don't talk about it. It's the tailors' code of honor, you know.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("Oh, I have wonderful clothes and shoes.");
      continue;
    }
    if(this.matches(input, "clothes")) {
      this.say("Oh, I have wonderful jackets, capes, tunics, leather legs, and scarfs.");
      continue;
    }
    if(this.matches(input, "shoes")) {
      this.say("Oh, I have wonderful leather boots and sandals.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Oh, so wait a little, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
