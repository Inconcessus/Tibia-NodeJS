import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

const POSTMAN_PRESENT = 2331;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dermot's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Now you own the key to the dungeon.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You've not enough money to buy the key.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, maybe next time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, traveller ${player.getName()}. How can I help you?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("See you again.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "present")) {
      if(POSTMAN.getMission(player, MISSION.DERMOT_PRESENT) !== STAGE.STARTED) {
        this.say("I don't understand what you are talking about.");
        continue;
      }

      this.say("You have a present for me?? Really?");
      return this.presentState;
    }

    if(this.matches(input, "job")) {
      this.say("I am the magistrate of this isle.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("I am not selling equipment. You'll have to visit Timur.");
      continue;
    }
    if(this.matches(input, "timur")) {
      this.say("He is the salesman in this village.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Dermot, the magistrate of this isle.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is not important on Fibula.");
      continue;
    }
    if(this.matches(input, "dermot")) {
      this.say("I am the magistrate of this isle.");
      continue;
    }
    if(this.matches(input, "magistrate")) {
      this.say("Thats me.");
      continue;
    }
    if(this.matches(input, "fibula")) {
      this.say("You are at Fibula. This isle is not very dangerous. Just the wolves bother outside the village.");
      continue;
    }
    if(this.matches(input, "wolf")) {
      this.say("There are a lot of wolves outside the townwall. They disturb our farmers.");
      continue;
    }
    if(this.matches(input, "farmer")) {
      this.say("The inhabitants of Fibula live on fishing, farming, and hunting.");
      continue;
    }
    if(this.matches(input, "dungeon") || this.matches(input, "sewer") || this.matches(input, "monster")) {
      this.say("Oh, my god. In the dungeon of Fibula are a lot of monsters. That's why we have sealed it with a solid door.");
      continue;
    }
    if(this.matches(input, "entrance")) {
      this.say("The entrance is near here.");
      continue;
    }

  }

}

NPCScript.prototype.presentState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Hmm, maybe next time.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, POSTMAN_PRESENT, 1)) {
    this.say("What? There is no present, at least none for me! Stop this foolish jokes!");
    return null;
  }

  this.say("Thank you very much!");
  POSTMAN.completeMission(player, MISSION.DERMOT_PRESENT);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, I cannot talk to two persons at the same time. You'll have to wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
