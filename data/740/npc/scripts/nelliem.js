import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Nelliem's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here!";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "No money, no deal!";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Then not.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, ${player.getName()}, traveller from afar...`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Go...! Learn the secret to green thumbs and may Crunor be good to you...");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Nelliem.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("To keep my thumbs green and to sell our garden equipment, as you can see on that shelves.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell shovels, picks, scythes, machetes, ropes, pitchforks, rakes, hoes, brooms, fishing rods and brandnew crowbars from Kazordoon.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("May he bless all plants.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It's a good time to sow some seeds.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell shovels, picks, scythes, machetes, ropes, pitchforks, rakes, hoes, brooms, fishing rods and brandnew crowbars from Kazordoon.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hold on, ${player.getName()}, I am busy. Just stand in the line.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
