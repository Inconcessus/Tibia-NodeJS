import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes James's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I am sorry, but you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe later.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hi there ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("Fine, thanks.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell some food.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a humble farmer.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("James.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I am too poor to afford a watch.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Sorry, can't offer you any help.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There are dangerous monsters and renegade knights in the northwest behind the river and the mountain.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("I stay away from dungeons as far as I can.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("May Crunor bless our harvests.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I never saw him in person.");
      continue;
    }
    if(this.matches(input, "daniel")) {
      this.say("A brave warrior as far as a farmer like me can tell.");
      continue;
    }
    if(this.matches(input, "avar")) {
      this.say("He scares me a little.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("The mages and druids have quite an appetite. They buy much from me and summon even more food.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "weapon") || this.matches(input, "spell")) {
      this.say("I am nothing but a humble farmer and know nothing about that.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("If I were you, I would stay here.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "edron")) {
      this.say("I was born in Thais, but my family moved to Edron among the first settlers.");
      continue;
    }
    if(this.matches(input, "buy")) {
      this.say("I can offer you bread, cheese, ham, meat, and apples.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, meat, and apples.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Talking right now, ${player.getName()}. Wait a second.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
