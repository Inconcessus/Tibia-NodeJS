import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const ITEM_ID = Object.freeze({
  BANANA: 2676,
  STUDDED_SHIELD: 2526
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Willie's lightweight conversation script.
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

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here you are.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You don't have one.";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "Then not.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hiho ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Yeah, bye ${player.getName()}.`);
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Willie.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a farmer and a cook.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Help yourself, I have not stolen my time.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you bread, cheese, ham, or meat.");
      continue;
    }
    if(this.matches(input, "banana")) {
      this.say("Have you found a banana for me?");
      return this.bananaState;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Fine enough.");
      continue;
    }
    if(this.matches(input, "cook")) {
      this.say("I try out old and new recipes. You can sell me all food you have.");
      continue;
    }
    if(this.matches(input, "recipe")) {
      this.say("I would love to try a banana-pie. But I lack the bananas. If you get me one, I will reward you.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Am I a clock or what?");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Are you afraid of monsters ... you baby?");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("I have no time for your dungeon nonsense.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("What about them? Do you live there?");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I am a farmer, not a preacher.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I'm glad that we don't see many officials here.");
      continue;
    }
    if(this.matches(input, "obi")) {
      this.say("This little $&#@& has only #@$*# in his mind. One day I will put a #@$@ in his *@&&#@!");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("This joke of a man thinks he is sooo important.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("Uhm, fine guy I think.");
      continue;
    }
    if(this.matches(input, "cipfried")) {
      this.say("Our little monkey.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("Quite a babe.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I'm not in the weapon business, but if you don't stop to harass me, I will put my hayfork in your &$&#$ and *$!&&*# it.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I am magician in the kitchen.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I know how to spell and i know how to spit, you little @!#&&. Wanna see?.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("If I were you, I would stay here.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "sell", "fish")) {
      this.say("Go away with this stinking &*#@@!");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell food of many kinds.");
      continue;
    }
    if(this.matches(input, "buy")) {
      this.say("I buy food of any kind. Since I am a great cook I need much of it.");
      continue;
    }

  }

}

NPCScript.prototype.bananaState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.exchangeItems(player, ITEM_ID.BANANA, 1, ITEM_ID.STUDDED_SHIELD, 1)) {
    this.say("Hm, you don't have it.");
    return this.baseState;
  }

  this.say("A banana! Great. Take this shield, so the &#@&* monsters don't beat the &@*&@ out of you.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Nah, I am talking. Wait here.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("YOU RUDE $!@##&");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("YOU RUDE $!@##&");
}

export { NPCScript };
