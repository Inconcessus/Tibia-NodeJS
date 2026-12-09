import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { HUGO, KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lubo's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to my adventurer shop, ${player.getName()}! What do you need?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Lubo, the owner of this shop.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am selling equipment for adventurers. Do you need anything?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell torches, fishing rods, ropes, water hoses, backpacks, apples, and maps.");
      continue;
    }
    if(this.matches(input, "maps")) {
      this.say("Oh! I'm sorry, I sold the last one just five minutes ago.");
      continue;
    }
    if(this.matches(input, "stable")) {
      if(KAZORDOON_PARADOX.getHugoMyth(player) === HUGO.FOUND_FOOTNOTE) {
        this.say("My grandpa told me, in the old days there were some behind this cottage. Nothing big though, just small ones, for chicken or rabbits.");
        KAZORDOON_PARADOX.advanceHugoMyth(player, HUGO.FOUND_FOOTNOTE);
      } else {
        this.say("Sorry speak louder I can't hear you.");
      }
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "mountain")) {
      this.say("It is said that once there lived a great magician on the top of this mountain.");
      continue;
    }
    if(this.matches(input, "magician")) {
      this.say("I don't remember his name, but it's said that his banner was the black eye.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("I sell the best apples in Tibia.");
      continue;
    }
    if(this.matches(input, "map")) {
      this.say("Oh! I'm sorry, I sold the last one just five minutes ago.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("There's a lot of magic flowing in the mountain to the north.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("If you want to buy weapons, you'll have to go to a town or city.");
      continue;
    }
    if(this.matches(input, "dog")) {
      this.say("This is Ruffy my dog, please don't do him any harm.");
      continue;
    }
    if(this.matches(input, "pet")) {
      this.say("There are some strange stories about a magicians pet names. Ask Hoggle about it.");
      continue;
    }
    if(this.matches(input, "finger")) {
      this.say("Oh, you sure mean this old story about the mage Dago, who lost two fingers when he conjured a dragon.");
      continue;
    }
    if(this.matches(input, "inn")) {
      this.say("Frodo runs a nice inn in the near town Thais.");
      continue;
    }
    if(this.matches(input, "crunor", "cottage")) {
      this.say("Ah yes, I remember my grandfather talking about that name. This house used to be an inn a long time ago. My family bought it from some of these flower guys.");
      continue;
    }
    if(this.matches(input, "flower", "guy")) {
      this.say("Oh, I mean druids of course. They sold the cottage to my family after some of them died in an accident or something like that.");
      continue;
    }
    if(this.matches(input, "accident")) {
      this.say("As far as I can remember the story, a pet escaped its stable behind the inn. It got somehow involved with powerfull magic at a ritual and was transformed in some way.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell torches, fishing rods, ropes, water hoses, backpacks, apples, and maps.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry ${player.getName()}, I am already talking to a customer. Please wait for your turn.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
