import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Maria's lightweight conversation script.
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
  return "You penniless beggar! Get out of here!";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hrmpf!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`The Hard Rock Tavern greets you, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}. Tell your friends about us and visit us again.`);
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Maria.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am running this upper part of the Hard Rock Tavern.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("We offer cookies, bread, cheese, ham, and meat, as well as eggs and tomatoes.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("I am running this upper part of the Hard Rock Tavern.");
      continue;
    }
    if(this.matches(input, "strange", "fellow")) {
      this.say("I don't know him. He seems very nervous and hes always fumbling around with this suspicious hat.");
      continue;
    }
    if(this.matches(input, "david") || this.matches(input, "brassacres")) {
      this.say("I am sorry but I don't know him personaly. I heared he entertained people here long before I moved to Venore.");
      continue;
    }
    if(this.matches(input, "upper", "part")) {
      this.say("Yes, that's here. Below is the Pit Tavern for those fighters that use the pits.");
      continue;
    }
    if(this.matches(input, "pits")) {
      this.say("Well, they do a lot of fighting down there.");
      continue;
    }
    if(this.matches(input, "maria")) {
      this.say("Yes, I am Maria, Maria Corona.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't be that hasty.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("In Venore, everyone is a king ... until he runs out of luck or money.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Good fighters need good entertainment. That's what they get here.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I think he's more a Thaian problem.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I'd rather have a stainless steel cooking pan than such a knife.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("It's a shame that this lousy city is the heart of the kingdom.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("In the long run it's money that rules everything in Tibia.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("As far as the merchants say it's economically unimportant.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("I can only hope those wild women don't scare away more customers than come here in order to fight against them.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Bah, only the usual swampelves stories.");
      continue;
    }
    if(this.matches(input, "swampelves")) {
      this.say("Well there's a hidden city called Shadowthorn of those warlike elves in the swamps. They are not amused of civilisation at their doorsteps and have been plotting against Venore for years.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("Food and drinks as much as you can pay for.");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("Do you want beer, wine, lemonade, or water?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`You're served soon, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Visit us again.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Visit us again.");
}

export { NPCScript };
