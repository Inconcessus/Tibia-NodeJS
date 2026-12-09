import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Karl's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here. Don't take it into the city though.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, come back with more gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe later.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Pshhhht! Not that loud ... but welcome.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Please come back, but don't tell others.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I won't tell you my name.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the responsible for our ... uhm ... resistance.");
      continue;
    }
    if(this.matches(input, "saloon")) {
      this.say("I am the responsible for our ... uhm ... resistance.");
      continue;
    }
    if(this.matches(input, "resistance")) {
      this.say("We fight the opression of the males and male needs by the women. This is our secret headquarters.");
      continue;
    }
    if(this.matches(input, "headquarters")) {
      this.say("Well its more a hidden tavern, so to say.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("Our offers are limited but here a man can buy what a man needs.");
      continue;
    }
    if(this.matches(input, "karl")) {
      this.say("Who told you that???");
      continue;
    }
    if(this.matches(input, "queen") || this.matches(input, "eloise")) {
      this.say("Well, shes not that bad ... but some of her laws are.");
      continue;
    }
    if(this.matches(input, "laws") || this.matches(input, "needs") || this.matches(input, "opression") || this.matches(input, "alcohol")) {
      this.say("Those crazy women forbid us alcohol in the city! Imagine that!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("They are the tools of opression. Hunting down every alcohol smuggler they can get.");
      continue;
    }
    if(this.matches(input, "smuggler")) {
      this.say("We collected money and hired one of the best smuggler in the whole land. His name is Todd.");
      continue;
    }
    if(this.matches(input, "todd")) {
      this.say("A true fighter for malehood. He will bring us all the hard stuff from Thais and even contact the king there to support us.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I'm sure if the king learns about our tragedy, he will support us with alcohol.");
      continue;
    }
    if(this.matches(input, "hard", "stuff")) {
      this.say("Todd took all the money we could gather to buy us the best stuff on the whole continent.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("I think Todd mentioned a Hugo once.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("Some travelers from Edron told about a great treasure guarded by cruel demons in the dungeons there.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "offers") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you beer. For wine and realy hard stuff we have to wait for Todd.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Just a moment.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
