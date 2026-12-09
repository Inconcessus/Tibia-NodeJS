import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const COOKBOOK = 2347;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Maryza's lightweight conversation script.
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
  return "No gold, no sale, that's it.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "You &/$#@!";
}

NPCScript.prototype.onFocus = function(player, input) {

  // Only answers when addressed by name
  if(!this.matches(input, "maryza")) {
    this.say("Talking to me?");
    return null;
  }

  this.say(`Welcome to the Jolly Axeman, ${player.getName()}. Have a good time!`);

}

NPCScript.prototype.onDefocus = function() {
  this.say("Yeah, bye");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "book") || this.matches(input, "cookbook")) {
      if(player.storage.getStorage(PLAYER_STORAGE.KAZORDOON_DWARVEN_COOKBOOK) !== null) {
        this.say("I'm sorry but I sell only one copy to each customer. Otherwise they would have been sold out a long time ago.");
        continue;
      }

      this.say("The cookbook of the famous dwarfish kitchen. You're lucky. I have a few copies on sale. Do you like one for 150 gold?");
      return this.cookbookState;
    }
    if(this.matches(input, "food")) {
      this.say("I sell normal and brown bread, meat, ham, cookies, rolls, and cheese made of mushrooms.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Maryza Firehand, daughter of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm the cook of the Jolly Axeman.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell normal and brown bread, meat, ham, cookies, rolls, and cheese made of mushrooms.");
      continue;
    }
    if(this.matches(input, "bloody", "mary")) {
      this.say("YOU &/$#@!");
      this.applyCondition(player, new Condition(CONST.CONDITION.POISON, -1, 4000, { "total": 15 }));
      gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.DRAWBLOOD);
      gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.POFF);
      gameServer.world.exchangeSystem.giveItems(player, 2228, 1);
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("I'm the cook of the Jolly Axeman.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("I am so proud of him. In drinking, he's second only to our mighty general.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("To busy, ask my husband.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Don't like these upper cave guys.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("We could better feed some dragons instead of these fools.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Heard that's what the humans call one of their boggiemen.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("A fine drinker and strategist. Wastes his skill with these idiots of the army. What a shame.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Would slice a dragon or two for steaks if i'd get it.");
      continue;
    }
    if(this.matches(input, "tark")) {
      this.say("He loved my dragonsteaks. Heard he died by a cave in while fighting drags in the Plains of Havoc.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Puny town for puny guys.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("We don't care much about outsiders anymore.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Don't like it, has an elfish touch, ye know?");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("The boys of the Savage Axe at the bridge are running wild in these days.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you some food if ye like.");
      continue;
    }

  }

}

NPCScript.prototype.cookbookState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("I have but a few copies, anyway.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, 150)) {
    this.say("No gold, no sale, that's it.");
    return this.baseState;
  }

  gameServer.world.exchangeSystem.giveItems(player, COOKBOOK, 1);
  player.setStorage(PLAYER_STORAGE.KAZORDOON_DWARVEN_COOKBOOK, 1);
  this.say("Here you are. Happy cooking!");

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {
  this.say("HEY! You lousy....!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("HEY! You lousy....!");
}
NPCScript.prototype.onBusy = function(player, input) {

  if(!this.matches(input, "maryza")) {
    this.say(`Talking to me, ${player.getName()}?`);
    return;
  }

  this.say(`Shut up ${player.getName()}. Busy. You wait!`);

}

export { NPCScript };
