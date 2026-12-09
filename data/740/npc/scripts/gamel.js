import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const LIFE_CRYSTAL = 2177;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gamel's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "And here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Hey, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe we will make the deal another time.";
}

NPCScript.prototype.onFocus = function() {
  this.say("Pssst! Be silent. Do you wish to buy something?");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye. Tell others about... my little shop here.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am selling some... things.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Names don't matter.");
      continue;
    }
    if(this.matches(input, "gamel")) {
      this.say("Oh, you know my name. Please don't tell it to the others.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Uhm... who sent you?");
      return this.rebellionState;
    }
    if(this.matches(input, "berfasmur")) {
      this.say("Never heard that name!");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell maces, staffs, daggers and brass helmets.");
      continue;
    }
    if(this.matches(input, "things")) {
      this.say("I sell maces, staffs, daggers and brass helmets.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell maces, staffs, daggers and brass helmets.");
      continue;
    }
    if(this.matches(input, "magic", "crystal")) {
      this.say("Did you bring me a magic crystal?");
      return this.crystalState;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell maces, staffs, daggers and brass helmets.");
      continue;
    }

  }

}

NPCScript.prototype.rebellionState = function*() {

  while((yield) !== "berfasmur") {
    continue;
  }

  this.say("So, you are a new recruit in the ranks of the rebellion! To proof your worthyness, go and get us a magic crystal.");
  return this.baseState;

}

NPCScript.prototype.crystalState = function*({ player }) {

  while(true) {
    if((yield) !== "yes") {
      continue;
    }

    if(gameServer.world.exchangeSystem.hasItems(player, LIFE_CRYSTAL, 1)) {
      this.say("Brilliant! Bring it to the priest Lugri so that he can cast a deathcurse on the king. The password is 'death to noodles'.");
      return this.baseState;
    }

    this.say("Idiot! You don't have the crystal!");
    this.applyCondition(player, new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": 2 }));
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.GREEN_RINGS);
    gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
    return this.baseState;
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Not right now.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
