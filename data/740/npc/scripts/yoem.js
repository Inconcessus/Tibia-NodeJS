import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Yoem's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, but I'm sure, it would fit nicely into your house.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello ${player.getName()}! Do you need some equipment for your house?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "furniture")) {
      this.say("I sell statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Yoem. I sell furniture and equipment.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Have you moved to a new home? I'm the specialist for equipping it.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}. Do you need a clock for your house?`);
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("You mean my specials, don't you?");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("I sell statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "special")) {
      this.say("My offers are permanently extraordinarily cheap.");
      continue;
    }
    if(this.matches(input, "statue")) {
      this.say("What statue would you like? A knights statue, a minotaur statue or a goblin statue?");
      continue;
    }
    if(this.matches(input, "table")) {
      this.say("Do you want to buy a small table, a round table, a square table or a big table?");
      continue;
    }
    if(this.matches(input, "cushioned", "chair")) {
      this.say("I can offer you a red cushioned chair or a green cushioned chair.");
      continue;
    }
    if(this.matches(input, "chair")) {
      this.say("I can offer you wooden chairs, rocking chairs, red cushioned chairs, green cushioned chairs and sofa chairs.");
      continue;
    }
    if(this.matches(input, "flower") || this.matches(input, "plant")) {
      this.say("I offer indoor plants, flower bowls, god flowers, honey flowers and potted flowers. What do you need?");
      continue;
    }
    if(this.matches(input, "pillow")) {
      this.say("I can offer small pillows, round pillows, square pillows and heart pillows. Which one might it be?");
      continue;
    }
    if(this.matches(input, "pottery")) {
      this.say("I offer vases, coal basins, amphora and large amphora. What do you need?");
      continue;
    }
    if(this.matches(input, "instruments")) {
      this.say("I can offer you a piano or a harp. What would you like?");
      continue;
    }
    if(this.matches(input, "decoration")) {
      this.say("I can offer water pipes, pendulum clock, telescopes, table lamps, rocking horses, globes and birdcages. I also sell wall hangings.");
      continue;
    }
    if(this.matches(input, "wall", "hangings")) {
      this.say("I can offer mirrors, paintings and cuckoo clocks.");
      continue;
    }
    if(this.matches(input, "painting")) {
      this.say("Would you like a landscape, a portrait or a still life. What is your choice?");
      continue;
    }
    if(this.matches(input, "mirror")) {
      this.say("I sell round mirrors, oval mirrors and edged mirrors. Which one might it be?");
      continue;
    }
    if(this.matches(input, "curtain")) {
      this.say("Well, actually it's better to call them tapestries.");
      continue;
    }
    if(this.matches(input, "containers")) {
      this.say("I offer drawers, dressers, lockers, crates, chests, boxes, barrels, trunks and troughs.");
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
