import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Mugluf's lightweight conversation script.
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
  this.say(`Greetings ${player.getName()}, seeker of delicacies.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("May Daraman's wisdom enlighten your soul.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am known as Mugluf the younger.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell meat, ham and salmon.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you meat, ham, and salmon.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is nothing but another illusion.");
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("Caliph Kazzan is our worldly leader.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Who might that be?");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("That must be an important Thaian noble. Regulary Darashian delicacies are sent for him to Thais.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("O seeker of artifacts, I have no need for other weapons then a fork, a spoon, and a knife.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I think we have some kind of trade agreements with them.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is an illusion, don't get trapped in it.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("This town must be far away, we rarely even hear about it here.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour")) {
      this.say("People say there is a dark cloud gathering in the west.");
      continue;
    }
    if(this.matches(input, "desert")) {
      this.say("It's a challenge to body and soul. Praised be Daraman to have brought us here to grow on this constant test.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you meat, ham, and salmon.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have meat, ham, and salmon.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I will talk to you as soon as I finished this deal, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
