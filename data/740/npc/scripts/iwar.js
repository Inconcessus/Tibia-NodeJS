import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Iwar's lightweight conversation script.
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
  this.say(`Hiho ${player.getName()}! Welcome to Kazordoon Furniture Store.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Guut bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "furniture")) {
      this.say("Me selling statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Me is Iwar Woodpecker, son of Earth, from the Savage Axes. Me run this store.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("You moving to new home? Me specialist for equipping it.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Time is ${gameServer.world.clock.getTimeString()}. You needing clock for your house?`);
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("You meaning my specials, eh?");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("Me selling statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "special")) {
      this.say("My offers permanently extraordinary cheap.");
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
  this.say(`One moment, ${player.getName()}, me busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
