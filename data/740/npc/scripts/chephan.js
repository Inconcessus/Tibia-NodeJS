import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Chephan's lightweight conversation script.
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

    if(this.matches(input, "name")) {
      this.say("I am Chephan, at your service.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell all the cooking gear you can dream of.");
      continue;
    }
    if(this.matches(input, "warehouse")) {
      this.say("Here you can by so many things you will need one day or another. Just have a look.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Watches are sold in the south east part of this warehouse.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Even a king needs a fork now and then. To scratch his back or to poke servants for example.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("They brought most of their cooking gear from thais.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("See this fork? Now imagine what a hero like you could do to an evil sorcerer with that fork! Care to buy one?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Just an oversized kitchenknife. Better buy the real thing.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thaian cooking gear is of inferior quality. Make sure to upgrade yours here as soon as you can.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is flat as this plate. You should buy one as a symbol for Tibia.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("So many women and so little intrest in cooking, horrible.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("My recipies are family secrets, sorry.");
      continue;
    }
    if(this.matches(input, "tax")) {
      this.say("Those taxes are killing me. And they are getting worse each year!");
      continue;
    }
    if(this.matches(input, "privilege")) {
      this.say("I don't feel that privileged. In fact our beloved city is bleeding for the profit of Thais.");
      continue;
    }
    if(this.matches(input, "gambling")) {
      this.say("Thanks to that taxes I have not enough spare money to gamble much.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("That would be: Buckets, bottles, mugs, cups, jugs, plates, baking trays, pots, pans, forks, spoons, knifes, wooden spoons, cleavers, spatulas, and rolling pins.");
      continue;
    }

  }

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Please come back with more money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "I hope next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ah, looking for some cooking gear today, ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`So long, ${player.getName()}.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me another minute, ${player.getName()}. I am talking already, but will be avaliable for you very soon.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
