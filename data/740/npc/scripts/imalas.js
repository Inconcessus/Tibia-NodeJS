import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Imalas's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}! What do you need?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*(context) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Imalas.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a shopkeeper. You can buy food here.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("Just have a look at my blackboard.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I have no watch.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("Sorry I know nothing more then it has to be a horrible place and that scares me enough.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("Just have a look at my blackboard.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am already talking to a customer. Please wait.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
