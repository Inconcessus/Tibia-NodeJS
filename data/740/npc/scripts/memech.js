import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const ITEM_ID = Object.freeze({ MAGIC_PLATE_ARMOR: 2472 });
const MAGIC_PLATE_ARMOR_PRICE = 6400;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Memech's lightweight conversation script.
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

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function() {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("May enlightenment be your path.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "sell", "magic", "plate", "armor")) {
      this.say("WOW! Do you really want to sell me a MAGIC plate armor?");
      return this.magicPlateArmorOfferState;
    }
    if(this.matches(input, "job")) {
      this.say("I sell weapons and armor to protect your mortal shell.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Memech.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is only a burden to the flesh.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("You will find the temple in the northeastern part of the town.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("Praise to the pharaoh. Blessed be our saviour.");
      continue;
    }
    if(this.matches(input, "oldpharaoh")) {
      this.say("Praised be our pharaoh who gave his father all the time in the world for contemplation and ascension.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The scarabs are wise as far as I know. They test each warrior's strength.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("This world is but a dying spark of a once great fire.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("The lost cities of the Tibian continent are caught in their false gods' jaws.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("I have been told the dwarves are worthy fighters. It is a shame their Rah will perish upon death.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves are a rare sight on this continent. I know little about this race and their ways.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("The continent's name was changed to Darama after Daraman spread his teachings here. I don't know its old name, I'm afraid.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman is acknowledged as a prophet, though it is said he was misguided. I think you should better ask somebody in the temple about such issues.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Our home is blessed and protected by the power of our pharaoh.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("Well, the temple teaches us that the false gods want to steal our Rah.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("This is nothing I understand. I am but a simple man.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("Thats religious stuff, and I don't know much about it. It's about the union and the separation of Akh, Rah and Uthun.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("Well, that is the mortal body. It is full of needs and thus sinful.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath must be great. No need to eat, to sleep or to do other things like that, you know.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is what people from other religions call the soul.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("That's what we learn and remember. It is who we are because of our memories. At least that's what I understand.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("Mortality is a bad thing. The dead mourn us for that. Quite nice of them. We should mourn ourselves as well, if I understand the priests correctly.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("The arena is a fun place to visit. You should go there to try out our quality equipment.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("That's where our pharaohs resides. The palace is to the east.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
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
      this.say("I am selling leather, chain, and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }

  }

}

NPCScript.prototype.magicPlateArmorOfferState = function*() {

  if(!this.isConfirmation(yield)) {
    this.say("Hmmm, what a pity! I have been looking for such an armor since a long time.");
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

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.MAGIC_PLATE_ARMOR, 1)) {
    this.say("Argl! You do not have one! Trying to tease me? Get lost or I call the guards!");
    return null;
  }

  gameServer.world.exchangeSystem.giveGold(player, MAGIC_PLATE_ARMOR_PRICE);
  this.say("Finally it is mine! Here is your money. Can I be of any further help?");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Taken away by the hands of time.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Taken away by the hands of time.");
}

export { NPCScript };
