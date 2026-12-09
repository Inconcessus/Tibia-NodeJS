import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ebenizer's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: bank coin-changing
Object.assign(NPCScript.prototype, MoneyChanger.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Yes? What may I do for you, ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Have a nice day.");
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
      this.say("My name? Ebenizer!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am running this Bank");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Hail to the king!");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Hail to the king!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Soldiers have not that much money that I would care about.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A true threat to wealth and trade.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("This weapon, if real, might be worth a lot.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We are in constant contact with the city of Thais.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}, precisely.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("There are countless ways of profit in this world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("It's underdeveloped and economically insignificant.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("The riches of our isle are its mineral resources.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I only care about financial news.");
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
  this.say(`It's not your turn ${player.getName()}. Wait please.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
