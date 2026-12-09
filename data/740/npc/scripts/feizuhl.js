import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Feizuhl's lightweight conversation script.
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
      this.say("I sell furniture both to the mourned and the enlightened.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I'm the mourned Feizuhl, pilgrim.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("It was a pleasure, pilgrim.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This is the continent of my birth, my death and also of my ascension, if I learn enough in my mortal days.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("If they would only see the light and follow the way of ascension. Thrice mourned be they.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("The false prophet lead his people into damnation. Mourned shall he be.");
      continue;
    }
    if(this.matches(input, "ankrahmun") || this.matches(input, "city")) {
      this.say("Our city is old. Older even then our beloved pharaoh.");
      continue;
    }
    if(this.matches(input, "pharaoh") || this.matches(input, "arkhothep")) {
      this.say("Our pharaoh holds the key to our ascension. Praised be our pharaoh.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Only if we leave mortality behind will we attain ascension.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("The ascension to salvation and perhaps even to divine status.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("The Akh'rah Uthun is the union of the three parts that were never meant to be bound together.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("The Akh is our vulnerable, ageing flesh.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is an important step towards ascension.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is our spiritual essence.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is our memory. Call it personality if you like.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("We are mortals and thus to be mourned, for while we are trapped in this frail form we are excluded from enlightenment and ascension.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("Look for the arena in the heart of our city.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace is located in the centre of our city, south of the arena.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("Look for the temple in the south-eastern section of Ankrahmun.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("I sell statues, tables, chairs, flowers, pillows, pottery, instruments, decoration, tapestries and containers.");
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

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, but I'm sure, it would fit nicely into your house.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, mourned ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
