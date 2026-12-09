import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Beatrice's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, item) {

  if(item.getId() === WATCH) {
    let action = item.getAction();
    let amount = item.getAmount();
    let watch = amount === 1 ? "a watch" : `${amount} watches`;
    return `Do you want to ${action} ${watch} for ${item.calculateCost()} gold?`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, hiho, and ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("See you later.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am called Beatrice.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("My job is to sell all kind of useful equipment.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I have seen him once. What a handsome man he is.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("I have seen him once. What a handsome man he is.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I supply them with some basic stuff.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I vaguely remember that name.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A myth like the screwdriver of Kurik or the endless vial of manafluid.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We are no longer in need to be supplied from there.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I don't like travelling much. I prefer to live in the safety of our city.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Though they rebelled against our king it's said that the city is very lovely.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("It's the best place to live at.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("There are always rumors about the dangers in the far north of Edron.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "equipment")) {
      this.say("My inventory is large, just have a look at the blackboard.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`You're next, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
