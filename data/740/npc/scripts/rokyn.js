import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rokyn's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: bank coin-changing
Object.assign(NPCScript.prototype, MoneyChanger.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho, Hiho, ${player.getName()}! What can I do for you?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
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
      this.say("I am Rokyn Pursesniffer, son of Fire, proud member of the Molten Rock fellowship.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I can change money for you.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()} right now.`);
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
  this.say(`Hey, ${player.getName()} gimme a minute, ok?`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Yeah, bye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Yeah, bye.");
}

export { NPCScript };
