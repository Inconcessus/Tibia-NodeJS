import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";
import { VOCATION } from "#player/vocation.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rachel's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: empty-vial buyback
Object.assign(NPCScript.prototype, VialBuyback.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {

  if(item.getId() === 2006) {
    return "Here you are. There is a deposit of 5 gold for an empty vial.";
  }

  return Trader.prototype.tradeSuccess.call(this, player, item);
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  if(item.getId() === 2006) {
    return "Come back, when you have enough money.";
  }

  if([ 2175, 2260 ].includes(item.getId())) {
    return "Come back when you have enough money.";
  }

  return "Sorry, you don't have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {

  if(item.getId() === 2006) {
    return "Hmm, but next time.";
  }

  if([ 2175, 2260 ].includes(item.getId())) {
    return "Hmm, maybe next time.";
  }

  return "As you wish.";
}

NPCScript.prototype.onFocus = function(player) {

  this.confirmingName = player.getVocation().isBaseVocation(VOCATION.SORCERER);

  if(this.confirmingName) {
    if(player.getSex().isFemale()) {
      this.say(`Welcome back, sister ${player.getName()}! Wasn't your name ${player.getName()}?`);
    } else {
      this.say(`Welcome back, brother ${player.getName()}! Wasn't your name ${player.getName()}?`);
    }
    return;
  }

  this.say(`Welcome ${player.getName()}! Whats your need?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}`);
}

NPCScript.prototype.getBaseState = function() {

  if(this.confirmingName) {
    return this.nameConfirmationState;
  }

  return this.baseState;

}

NPCScript.prototype.nameConfirmationState = function*({ player }) {

  this.confirmingName = false;

  let input = yield;

  if(input === "yes") {
    this.say("I thought so, what do you want?");
  } else if(input === "no") {
    this.say("First lesson: DON'T LIE TO RACHEL!");
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.HITBYFIRE);
    gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
    this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 4, 9000));
  } else if(this.matches(input, "sorcerer")) {
    this.say("I thought only intelligent persons are allowed to become sorcerers.");
  } else {
    this.say("I am glad that only intelligent persons are allowed to become sorcerers.");
  }

  return this.baseState;
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the head alchemist of Carlin. I keep the secret recipies of our ancestors. Besides, I am selling mana and life fluids, spellbooks and blank runes.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling life and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "name")) {
      this.say("I am the illusterous Rachel, of course.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is of no meaning to us sorcerers.");
      continue;
    }
    if(this.matches(input, "wisdom")) {
      this.say("Wisdom arises from patience.");
      continue;
    }
    if(this.matches(input, "patience")) {
      this.say("You have to free yourself from unpatience to learn the deeper secrets of magic.");
      continue;
    }
    if(this.matches(input, "ancestor")) {
      this.say("We are a guild of old traditions and even older secrets.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Spells are the minor parts that make a sorcerer. To be one is a state of mind, not of a full spellbook.");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("Power is important, but it is just the way, not the ultimate goal.");
      continue;
    }
    if(this.matches(input, "goal")) {
      this.say("This secrect will be taught you by life, not by me.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in Tibia: Sorcerers, paladins, knights, and druids.");
      continue;
    }
    if(this.matches(input, "spell") || this.matches(input, "spells")) {
      this.say("I am too busy to teach you, ask in your guild about that.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}! One after the other.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("These impatient young brats!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("These impatient young brats!");
}

export { NPCScript };
