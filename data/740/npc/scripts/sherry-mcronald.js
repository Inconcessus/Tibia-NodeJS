import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import CONST from "#const/constants.json" with { "type": "json" };

const BREAD = 2689;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sherry McRonald's lightweight conversation script.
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
  this.say(`Hello ${player.getName()}! Welcome to our humble farm.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Grace our home with another visit soon.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I and my husband run this farm.");
      continue;
    }
    if(this.matches(input, "husband")) {
      this.say("My husband Donald is busy on the fields almost all night and day.");
      continue;
    }
    if(this.matches(input, "donald")) {
      this.say("My husband Donald is busy on the fields almost all night and day.");
      continue;
    }
    if(this.matches(input, "farm")) {
      this.say("It is a hard work, but the city needs us.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Sherry McRonald.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't have a watch.");
      continue;
    }
    if(this.matches(input, "weather")) {
      this.say("The weather is the best friend and the worst enemy of a farmer.");
      continue;
    }
    if(this.matches(input, "field")) {
      this.say("The druids helped us by placing a blessing on our fields.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("She is sooo charming. I can't believe she is not married yet! Have you met her?");
      return this.lyndaState;
    }
    if(this.matches(input, "sell", "bread")) {
      this.say("I will pay 2 gold for every bread, is that ok?");
      return this.breadState;
    }
    if(this.matches(input, "city")) {
      this.say("The city needs our crops.");
      continue;
    }
    if(this.matches(input, "crops")) {
      this.say("It's hard to harvest it, carry it to the mill in the north and make flour. If you can bake some bread I will buy it for 2 gold.");
      continue;
    }
    if(this.matches(input, "mill")) {
      this.say("The miller is a lazy fellow and afraid of his own mill, because he thinks it is spooked.");
      continue;
    }
    if(this.matches(input, "spooked")) {
      this.say("I don't know for sure. The miller claims that his mill is threatened by some monsters sometimes.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("King Tibianus granted us this farm to earn a living.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He is a friend of my husband.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("This lazy fellow has nothing better to do than to spread rumours.");
      continue;
    }
    if(this.matches(input, "bloodblade")) {
      this.say("He is an impressive warrior as far as I can tell.");
      continue;
    }
    if(this.matches(input, "muriel") || this.matches(input, "elane") || this.matches(input, "gregor") || this.matches(input, "marvik")) {
      this.say("We a mere peasants and don't know much about the guild leaders.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He doesn't talk much to us.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("He is too busy to care much about farmers like us.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("What a nice person he is.");
      continue;
    }
    if(this.matches(input, "spider") || this.matches(input, "monster") || this.matches(input, "help")) {
      this.say("Spiders infested the sewers beneath our farm. We need some help to exterminate them. My husband pays a reward for killed spiders.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you cheese, cherries, and melons.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have cheese, cherries, pumpkins and melons.");
      continue;
    }

  }

}

NPCScript.prototype.lyndaState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Oh, if you say so.");
  } else if(player.getSex().isFemale()) {
    this.say("She really should find a husband with ease! If you know a bachelor, introduce him to her.");
  } else {
    this.say("She really should find a husband with ease! You should ask her for a date.");
  }

  return this.baseState;

}

NPCScript.prototype.breadState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Maybe another time.");
    return this.baseState;
  }

  let backpack = player.equipment.peekIndex(CONST.EQUIPMENT.BACKPACK);
  let amount = backpack?.countItem(BREAD) ?? 0;

  if(amount < 1 || !gameServer.world.exchangeSystem.takeItems(player, BREAD, amount)) {
    this.say("Sorry, you don't have any bread.");
    return this.baseState;
  }

  let price = amount * 2;

  gameServer.world.exchangeSystem.giveGold(player, price);
  this.say(`Here you are ... ${price} gold.`);
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("What a strange person.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("What a strange person.");
}

export { NPCScript };
