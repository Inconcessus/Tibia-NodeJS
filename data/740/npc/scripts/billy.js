import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const ITEM_ID = Object.freeze({
  PAN: 2563,
  ANTIDOTE_RUNE: 2266
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Billy's lightweight conversation script.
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

  if(player.isPremium()) {
    this.say(`Howdy ${player.getName()}.`);
    return;
  }

  this.say("You did not pay your tax. Get lost!");
  return null;
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "pan")) {
      this.say("Have you found a pan for me?");
      return this.panState;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I think, I'm fine.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am farmer and a cook.");
      continue;
    }
    if(this.matches(input, "cook")) {
      this.say("I am the best cook around. You can sell me most types of food.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("Don't listen to that old wannabe, I'm the best cook around.");
      continue;
    }
    if(this.matches(input, "recipe")) {
      this.say("I would love to try a pancake. But I lack a decent pan. If you get me one, I will reward you.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Billy.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I came here to have some peace and leisure so leave me alone with 'time'.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Can't help you, sorry. I'm a cook, not a priest.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Don't be afraid, in the town you should be save.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("You'll find a lot of dungeons if you look around.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("The local sewers are invested by rats, fresh rats give a good stew, you can sell them to me.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I am the god of cooking, indeed!");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The king and his tax collectors are far away. You'll meet them soon enough.");
      continue;
    }
    if(this.matches(input, "obi")) {
      this.say("I like him, we usualy have a drink or two once a week and share storys about Willie.");
      continue;
    }
    if(this.matches(input, "seymour")) {
      this.say("I don't like his headmaster behaviour. Then again, he IS a headmaster after all.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("One of the kings best men, here to protect us.");
      continue;
    }
    if(this.matches(input, "cipfried")) {
      this.say("He never leaves this temple and only has time to care about those new arivals.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("Shes pretty indeed! I wonder if she likes bearded men.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Ask one of the shopkeepers. They make a fortune here with all those wannabe heroes.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "spell")) {
      this.say("I can spell but know no spell.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("There is so much to be explored! Better hurry to get to the continent!");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you bread, cheese, ham, or meat.");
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
      this.say("I sell various kinds of food.");
      continue;
    }
    if(this.matches(input, "buy")) {
      this.say("I buy food of most kind. Since I am a great cook I need much of it.");
      continue;
    }

  }

}

NPCScript.prototype.panState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("$&*@!");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.exchangeItems(player, ITEM_ID.PAN, 1, ITEM_ID.ANTIDOTE_RUNE, 1)) {
    this.say("Hey! You don't have it!");
    return this.baseState;
  }

  this.say("A pan! At last! Take this in case you eat something my cousin has cooked.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {

  if(player.isPremium()) {
    this.say("Can't you see i am talking? Wait!");
    return;
  }

  this.say("You did not pay your tax. Get lost!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("YOU RUDE $§&$");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("YOU RUDE $§&$");
}

export { NPCScript };
