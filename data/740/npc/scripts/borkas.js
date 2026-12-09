import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Borkas's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "shop")) {
      this.say("I'm into sellin' furniture. My grandfather was in that business, then my father, and so am I.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I'm Borkas Flersson, but let's not waste precious tradin' time with smalltalk.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Time is ${gameServer.world.clock.getTimeString()} now.`);
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("No prob.");
      continue;
    }
    if(this.matches(input, "allen") || this.matches(input, "richardson")) {
      this.say("Hes my boss but he likes to be one of us and sells some of his wares personally.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("I'm selling containers here.");
      continue;
    }
    if(this.matches(input, "containers")) {
      this.say("I offer drawers, dressers, lockers, crates, chests, boxes, barrels, trunks and troughs.");
      continue;
    }

  }

}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, but I'm sure, it would fit nicely into your house.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hey ${player.getName()}, what'cha want?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Thanks and see ya.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hey, ${player.getName()}. Would ya mind not interruptin'? Thanks.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Yeah, sod off...");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Yeah, sod off...");
}

export { NPCScript };
