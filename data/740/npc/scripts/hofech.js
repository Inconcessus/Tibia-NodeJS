import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hofech's lightweight conversation script.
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
  this.say(`Welcome ${player.getName()}! Have a look at my wares, my friend.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Daraman's blessings.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "furniture")) {
      this.say("I sell statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Hofech Ibn Kalith.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am selling furniture and equipment to grace the homes.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} my friend.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("The caliph has the finest home and interior decoration in Darashia.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("The prophet is alive! Both in the heavens and in our our hearts.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I don't know about such a person, my friend.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I think if that sword really existed, it would make a splendid decoration for any wall.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The wood we are using to make our exquisite furniture is partly supplied by Thais.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("One day I will take my flying carpet to see the whole world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I was not there yet. But I plan to travel there one day.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("I sell statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
      continue;
    }
    if(this.matches(input, "special")) {
      this.say("My offers are extraordinarily cheap, given the fine quality of our stock. Just look at that table!");
      continue;
    }
    if(this.matches(input, "carpet")) {
      this.say("No no, I don't sell any carpets.");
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
  this.say(`${player.getName()}, just a moment, please.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
