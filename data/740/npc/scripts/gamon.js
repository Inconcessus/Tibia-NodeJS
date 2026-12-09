import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gamon's lightweight conversation script.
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

    if(this.matches(input, "job")) {
      this.say("I am Thais's foremost furniture salesman.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News? Of course there's news! There's a new furniture man in town, and he's here to stay!");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Excellent! Never felt better in my life!");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My friends call me Gamon. My fans call me the incredible Gammy!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Any time's a good time to buy some furniture.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is obsessed with its past. Everybody here is so proud of their history. Bah! Thais might have a long history, but it has no idea when it comes to interior decoration.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The place where it all happens. That town really rocks! Thais could learn a lot about interior decoration from Venore!");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("There are a few rumours about a rebellion, but that is all they are.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Well - a few paranoid souls think that Venore wants to gain independence from Thais. Nothing more than rumours.");
      continue;
    }
    if(this.matches(input, "quality")) {
      this.say("Our furniture is produced by the finest carpenters on the continent using the rare wood of the Venorean marsh willow!");
      continue;
    }
    if(this.matches(input, "marsh", "willow")) {
      this.say("You can't get any better wood in this world. And it has got a nice smell to it, too. There is nothing nicer than a marsh willow campfire.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("His Royal Highness will start to appreciate the superior quality of our stock soon enough!");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("I heard rumours he has some special offers for customers who know to ask for the correct things.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He's incredibly slow. Just your average postman, I guess.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He sells stuff of inferior quality. Nothing compared to venores high quality goods.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("That old monk has probably never left that overcrowded town here.");
      continue;
    }
    if(this.matches(input, "quest")) {
      this.say("A quest?! Who needs quests when there is interior decorating!");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Bozo! Damn that clown! He keeps making fake orders. It isn't funny to deliver a wardrobe to an address that doesn't even exist, you know!");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia is a wonderful place full of business opportunities.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("I've said it a thousand times! That place needs a complete refurbishing!");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("The sorcerers guild could realy need someone with taste to redecorate it.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("She's pretty, but I am the kind of man who enjoys a long and healthy life.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Druids are obsessed with trees and the bane of any carpenter.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Those knights know how to party. And after such partys theres allways need for new furniture.");
      continue;
    }
    if(this.matches(input, "guild") || this.matches(input, "merchants")) {
      this.say("Now those people really talk business. There is a new era dawning.");
      continue;
    }
    if(this.matches(input, "twins") || this.matches(input, "topsy") || this.matches(input, "turvy")) {
      this.say("Ah, those twins. Strange people they are (*sigh*). Oh, they are great to work with, of course. Excellent quality, competetive prices! But well... (whispers) they give me the creeps!");
      continue;
    }
    if(this.matches(input, "creeps")) {
      this.say("Yes! I can never figure out which is which. And they are always watching me!");
      continue;
    }
    if(this.matches(input, "watching")) {
      this.say("Look! They are doing it again! And they are always smiling!");
      continue;
    }
    if(this.matches(input, "smiling")) {
      this.say("Yes! Smiling! How a professional sales artist such as myself is supposed to work in such an atmosphere is beyond me!");
      continue;
    }
    if(this.matches(input, "artist")) {
      this.say("Yes! Selling is a form of art! The elaborate combination of rhetoric and acting which serves to create a sublime longing for the infinite, embodied by second class furniture.");
      continue;
    }
    if(this.matches(input, "rug")) {
      this.say("Oh, silly me! Rugs are out of stock at the moment! But we expect a new shipment anytime. Just watch out for the next update!... Of our inventory I mean.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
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

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, but I'm sure, it would fit nicely into your house.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`Well, hello there, Lady, ${player.getName()} welcome to Gamon's humble furniture shop!`);
  } else {
    this.say(`Nice to meet you, Mister ${player.getName()}! Looking for furniture? You've come to the right place!`);
  }
}

NPCScript.prototype.onDefocus = function() {
  this.say("You'll come back. They all do.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say("One moment, please. I got a customer here.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say(player.getSex().isFemale() ? "Lady? Lady?? Hm. How strange..." : "Now where's he gone? I could have sworn...");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say(player.getSex().isFemale() ? "Lady? Lady?? Hm. How strange..." : "Now where's he gone? I could have sworn...");
}

export { NPCScript };
