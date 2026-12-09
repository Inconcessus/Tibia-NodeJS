import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Muzir's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: bank coin-changing
Object.assign(NPCScript.prototype, MoneyChanger.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! Daraman's blessings.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    let conversion = this.moneyChangeState(input);

    if(conversion !== null) {
      return conversion;
    }
    if(this.matches(input, "change") || this.matches(input, "exchange")) {
      this.say("Do you want to exchange gold, platinum or crystal coins?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Muzir.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am honoured to be the grandwezir of the caliph.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("I am caretaker for the fortune of our beloved and wise caliph.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("I take it upon me to involve myself with worldly issues for the prosperity of our community. I hope the taint of wealth does not harm my soul too much.");
      continue;
    }
    if(this.matches(input, "wezir") || this.matches(input, "wealth")) {
      this.say("I am responsible for the wealth of our beloved and wise caliph. I can also change money for you.");
      continue;
    }
    if(this.matches(input, "bank")) {
      this.say("We can change money for you.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "buy") || this.matches(input, "money")) {
      this.say("We exchange gold, platinum and crystal coins.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am busy. Please wait for your turn.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
