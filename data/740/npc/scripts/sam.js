import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const MAGIC_PLATE_ARMOR = 2472;
const MAGIC_PLATE_ARMOR_PRICE = 6400;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Sam's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to my shop, adventurer ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye and come again.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Samuel, but you can call me Sam.");
      continue;
    }
    if(this.matches(input, "job") || this.matches(input, "shop")) {
      this.say("I am the blacksmith. If you need weapons or armor - just ask me.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I know nothing of interest.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I sell and buy weapons, armor, helmets, and shields. So you are able to slash the monsters.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("My offers are weapons, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "weapons")) {
      this.say("I have hand axes, axes, spears, maces, battle hammers, swords, rapiers, daggers, and sabres. What's your choice?");
      continue;
    }
    if(this.matches(input, "helmets")) {
      this.say("I am selling leather helmets and chain helmets. What do you want?");
      continue;
    }
    if(this.matches(input, "armors")) {
      this.say("I am selling leather, chain and brass armors. What do you need?");
      continue;
    }
    if(this.matches(input, "trousers")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }
    if(this.matches(input, "sell", "magic", "plate", "armor")) {
      this.say("WOW! Do you really want to sell me a MAGIC plate armor?");
      return this.magicPlateArmorOfferState;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king supports Tibia's economy a lot.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He is a monk of some kind!");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("Uhm! ---blush---");
      continue;
    }
    if(this.matches(input, "harkath") || this.matches(input, "general")) {
      this.say("A warrior who is a joy for Banor.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I supply the army with weapons and armor.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A threat for mankind! Buy weapons to be ready to face him.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("I was named after my grandfather.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He can tell a tale or two about his adventures with baxter in their younger days.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("I don't like crowded places like his bar.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Oh, I hardly know her.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Sorcerers seldom need my skills.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("His guild relies heavily on my wares.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("I never visited his ... cave or whatever it's called.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He is funny now and then.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("A fine warrior.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("Oswald isn't one of the most liked people in this city.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("The McRonalds are the local farmers, aren't they?");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("I just know some rumours that he is a follower of evil.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It is rumoured to be a weapon beyond mortal craftsmanship.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Yeah, these awful beasts. They live in the forests near the city and in the sewers and dungeons.");
      continue;
    }
    if(this.matches(input, "dungeon") || this.matches(input, "sewer")) {
      this.say("Below our city are the sewers and I heard about a passage to the deeper dungeons.");
      continue;
    }
    if(this.matches(input, "passage")) {
      this.say("Don't ask me. I have never been there.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("You are welcome.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("My offers are weapons, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have hand axes, axes, spears, maces, battle hammers, swords, rapiers, daggers, and sabres. What's your choice?");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling leather helmets and chain helmets. What do you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling leather, chain and brass armors. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }

  }

}

NPCScript.prototype.magicPlateArmorOfferState = function*() {

  if(!this.isConfirmation(yield)) {
    this.say("Hmmm, what a pity! I am looking for such an armor since I live in Thais.");
    return this.baseState;
  }

  this.say(`Oh, unbelievable! I would pay ${MAGIC_PLATE_ARMOR_PRICE} gold for this wonderful piece of armor. Are you still interested?`);
  return this.magicPlateArmorSaleState;

}

NPCScript.prototype.magicPlateArmorSaleState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Maybe my offer is too low? Unfortunately I can not bring up more money, I am just a smith.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, MAGIC_PLATE_ARMOR, 1)) {
    this.say("Argl! You do not have one! Trying to tease me? Get lost or I call the guards!");
    return;
  }

  gameServer.world.exchangeSystem.giveGold(player, MAGIC_PLATE_ARMOR_PRICE);
  this.say("Finally it is mine! Here is your money. Can I be of any further help?");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
