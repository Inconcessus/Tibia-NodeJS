import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Omur's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Oh, I'm sorry, but I can't give you credit.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Don't you like my wares?";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome at the humble booth of Omur, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("May your soul flourish like dunegrass after a rainfall.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am called Omur.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell rare fruits and vegatables from our lands and distant places.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you fruits and vegetables.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Don't become a slave of a watch.");
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("Ah, Caliph Kazzan; thrice praised be his name. May his life be as long as the beard of the king of all djinns.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I think I have heard a traveller from the west mention that name.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Is that the name of a djinn?");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We import some goods from there in exchange for ours.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is nothing but a vain seduction.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I know almost nothing about that town. It must be exotic and entertaining. A place of distractions from the true path.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour")) {
      this.say("Sometimes the desertwind carries the crys and mourning of the tortured souls from Drefia far into the desert.");
      continue;
    }
    if(this.matches(input, "desert")) {
      this.say("It's not called the Devourer for nothing.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "food")) {
      this.say("I can offer you fruits and vegetables.");
      continue;
    }
    if(this.matches(input, "fruit")) {
      this.say("I have oranges, bananas, grapes, and melons. What do you want?");
      continue;
    }
    if(this.matches(input, "vegetable")) {
      this.say("I have carrots, pumpkins and tomatoes. What do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me a minute to finish this deal, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
