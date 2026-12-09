import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dixi's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe next time.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`Hello, Mam. How may I help you, ${player.getName()}.`);
  } else {
    this.say(`Hello, Sir. How may I help you, ${player.getName()}.`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getSex().isFemale() ? "Good bye, Mam." : "Good bye, Sir.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I'm Dixi.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm helping my grandfather Obi with this shop. Do you want to buy or sell anything?");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("We sell weapons, shields, armor, helmets, and equipment. For what do you want to ask?");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thank you.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("What do you need? We sell weapons, armor, helmets, shields, and equipment.");
      continue;
    }
    if(this.matches(input, "sell", "club")) {
      this.say("I'm sorry, we don't buy this.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("We're selling many things. Please have a look at the blackboards downstairs to see a list of our inventory.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("If you need something, please let me know.");
      continue;
    }
    if(this.matches(input, "stuff")) {
      this.say("We sell equipment of all kinds. Please let me know if you need something.");
      continue;
    }
    if(this.matches(input, "wares")) {
      this.say("We sell weapons, shields, armor, helmets, and equipment. For what do you want to ask?");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("We sell spears, rapiers, sabres, daggers, hand axes, axes, and short swords. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("We sell jackets, coats, doublets, leather armor, and leather legs. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("We sell leather helmets, studded helmets, and chain helmets. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("We sell wooden shields and studded shields. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("We sell torches, bags, scrolls, shovels, picks, backpacks, sickles, scythes, ropes, fishing rods. Just tell me what you want to buy.");
      continue;
    }
    if(this.matches(input, "pick")) {
      this.say("I am sorry, an agent of Al Dee bought all our picks. Now he has a monopoly on them.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}. I'll be with you in a moment.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye.");
}

export { NPCScript };
