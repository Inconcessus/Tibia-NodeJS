import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const WATCH = 2036;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ahmet's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, item) {

  if(item.getId() === WATCH) {
    let amount = item.getAmount();
    return amount === 1
      ? `Do you want to buy one of my high quality watches for ${item.calculateCost()} gold?`
      : `Do you want to buy ${amount} of my high quality watches for ${item.calculateCost()} gold?`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I sell equipment of all sorts.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Ahmet.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It were foolish of me to tell you the time, because then you won't buy a watch.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple is a school for us mourned mortals. The teachings of the temple help us to find our way through our mortal days.");
      continue;
    }
    if(this.matches(input, "pharaoh") || this.matches(input, "arkhothep")) {
      this.say("Blessed be the pharaoh. He is our saviour. I hope that one day I will be chosen.");
      continue;
    }
    if(this.matches(input, "oldpharaoh") || this.matches(input, "ashmunrah")) {
      this.say("The foolish old pharaoh withheld knowledge and power from his son, knowing that he would surpass him in every aspects. But his son granted him the chance to ascend.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The eternal burrowers are the keepers of all the secrets their kind has unearthed in countless aeons.");
      continue;
    }
    if(this.matches(input, "chosen")) {
      this.say("Only the most worthy and pious are chosen to join the armies of the pharaoh. In undeath they follow the path of ascension.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is nothing but a sigil of death, a monument of decay. We have to attune to death to become one with the world.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("The vain cities of the Tibian continent think they are at the centre of the universe. Little do they know about the wisdom of the pharaoh.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("We rarely see a traveler of the small folk here.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves are a rare sight in our lands.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("Life here is harsh, but only this way can we deny the temptations that might damage our Rah and our Uthun to our traitorous flesh.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("The foolishness of their ways will eventually spell their doom.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("He was close to the truth, but he lacked the wisdom and vision of our pharaoh.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Our city will endure the sands of the desert and the grinding teeth of time.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Mortality is our curse. Mourned shall we be.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("The great traitors are trying to doom us.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Godhood is at our disposal if only we throw of the shackles of mortal flesh.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("The Akh'rah Uthun is what we are.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("Your cursed bodys are called the Akh. As long as we are alive the Akh makes us weak and vulnerable.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is the path to ascension which the chosen may follow.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah could be called our soul.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is that what we learn and remember.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("We are mortals and thus miserable creatures that are to be mourned.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("The arena is east of here.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace is the home of our beloved pharaoh.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "goods") || this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I sell shovels, picks, scythes, bags, ropes, backpacks, plates, cups, scrolls, documents, parchments, lightsources and watches. Of course, I sell fishing rods, too.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("I sell torches, candlesticks, candelabra, and oil.");
      continue;
    }

  }

}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "I hope it will serve you well, my prized customer.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "My twelve starving children don't allow me to sell it for less, o grandmaster of haggling.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "What a pity.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "I hardly can explain to my wife why I gave you that much money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you own none.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May enlightenment be your path.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
