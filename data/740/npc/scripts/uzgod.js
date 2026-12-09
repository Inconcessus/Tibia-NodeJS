import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Uzgod's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Me thank you. Here is your stuff.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "No gold, no deal, jawoll.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "I sorry you not buy.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here is your money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You not have it.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "You not have so many.";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "You my sorry not to sell.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho ${player.getName()}! Wanna weapon, eh?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Guut bye. Coming back soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Me is Uzgod Hammerslammer, son of Fire, from the Savage Axes. You can say you to me.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Me a blacksmith is, an' weapons me sell. You want buy weapons?");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Me offer you light an' heavy weapons.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("You want sell me excalibug for 1000 platinum coins and an enchanted armor?");
      return this.excalibugState;
    }
    if(this.matches(input, "shop")) {
      this.say("Me a blacksmith is, an' weapons me sell. You want buy weapons?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Time is ${gameServer.world.clock.getTimeString()} now.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("You can buy the weapons me maked or sell weapons you have, jawoll.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Me make often hunt on big nasties. Me small, but very big muscles me have, jawoll.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("We no dungeon need. We prison isle have.");
      continue;
    }
    if(this.matches(input, "prison")) {
      this.say("Bad ones locked up there. Never come out again there, jawoll.");
      continue;
    }
    if(this.matches(input, "mines")) {
      this.say("Me hacking and smashing rocks as me was little dwarf, jawoll.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("Me enjoy doing that.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What you need? Me just the weapons sell.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("Me having clubs, daggers, spears, axes, swords, maces, rapiers, and sabres. What is your choice?");
      continue;
    }
    if(this.matches(input, "heavy")) {
      this.say("Me having the best two handed swords in tibia. I also sell battle hammers. What is your choice?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("Me offer you light an' heavy weapons.");
      continue;
    }
    if(this.matches(input, "helmet") || this.matches(input, "armor") || this.matches(input, "shield")) {
      this.say("Me just sell weapons.");
      continue;
    }
    if(this.matches(input, "pickaxe")) {
      this.say("True dwarven pickaxes having to be maded by true weaponsmith! Me order book full though.");
      continue;
    }

  }

}

NPCScript.prototype.excalibugState = function*() {

  switch(yield) {
    case "yes":
      this.say("Stop make fun of old dwarf, you not having it!");
      break;
    case "no":
      this.say("Me wouldn't sell it, too.");
      break;
    default:
      this.say("You joke with me!");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Silence ${player.getName()}, Me busy! Wait!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
