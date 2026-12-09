import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Boozer's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "And here is what you ordered.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You don't have the gold. If we were gambling I'd call you a cheater ... and you know what happens to cheaters, don't you?";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Then not, fine with me.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the Hard Rock Racing Track, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("You'll be back.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Just call me Boozer. Everyone does that.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the bartender here at the racing track.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you food and drinks. Get anything else somewhere else and don't bother me.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("So you are looking for food? We have cookies, bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("I can offer you beer, wine, lemonade, and water.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(player.getSex().isFemale() ? "No clue, girl." : "No clue, boy.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("I am the bartender here at the racing track.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("I heard about his tiny tavern in Thais.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king is far away, so who cares?");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Good customers.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Guess he'd be bad news for business.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Heard about it now and then. Then again I also hear there a bogeyman somewhere in the swamps.");
      continue;
    }
    if(this.matches(input, "bogeyman")) {
      this.say("Just a tale to scare the kids.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("If you like that Thais that much just go there.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("People from all over Tibia come here to buy, sell, gamble, and get drunk until they puke.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Heard about that women there. Must visit that wenches someday.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("I guess they just have not met the right man yet.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("The swampelves, down at Shadowthorn, are up to some trouble again.");
      continue;
    }
    if(this.matches(input, "swampelves")) {
      this.say("Some elves gone evil so to say. They now live in a small village to the south called Shadowthorn. No big deal. Who cares about some carrot-eating musicians at all?");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you food and drinks. Get anything else somewhere else and don't bother me.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
