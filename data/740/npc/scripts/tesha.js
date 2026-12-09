import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tesha's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: bank coin-changing
Object.assign(NPCScript.prototype, MoneyChanger.prototype);

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have that many.";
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

    let conversion = this.moneyChangeState(input);

    if(conversion !== null) {
      return conversion;
    }
    if(this.matches(input, "change") || this.matches(input, "exchange")) {
      this.say("Do you want to exchange gold, platinum or crystal coins?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am the mourned Tesha.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell and buy gems and jewelry.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is yet another burden that lies heavy on our mortal bodies.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple can offer us guidance and solace in our mortal existence.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("He is the benevolent father of this nation. Blessed be our saviour.");
      continue;
    }
    if(this.matches(input, "oldpharaoh")) {
      this.say("This poor man could not comprehend his son's wisdom. Perhaps he has spelled his own eternal doom.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The priests say they are sacred beings, although ... <whispers>I find them scary!");
      continue;
    }
    if(this.matches(input, "chosen")) {
      this.say("I can only hope my humble work for our community and for the temple will make me worthy one day to be elevated to the rank of a chosen one. One to whom the path of ascension is opened up through undeath.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is so huge, and I have seen so little. Perhaps if I am chosen one day I will travel and see it all.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("Those citites are so far away. So far that the enlightened preachings of our divine pharaoh cannot reach those poor misguided souls.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("Dwarves have a strong Akh. This makes them arrogant and deaf to the true creed.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Most elves lack the sincerity to strive for ascension. At least that's what the priests are telling us.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("In the desert the lines of life and death are clearly drawn. Because of this it is easier for us, its children, to focus on them. In the jungle those lines are fuzzy and blurred, and people easily fall victim to temptation.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("Those poor souls there might still be saved if only they listened.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("He was a great man. If he had left his mortal existence behind he might have become one of the greatest prophets of the true faith, second only to the pharaoh himself.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("This city is both a refuge and centre of learning for the believers of the true faith taught by his divine majesty the pharaoh.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Mortality can be overcome. It is a sickness, but it can be cured through undeath.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("These greedy beings are trying to devour us all. May the pharaoh thwart their evil plans and free us from their reign of terror!");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Oh, I am not asking for much, you know. I mean, I really don't have to be a god or something. All I wish for is a bit of the wisdom that comes with ascension.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("I don't really understand this concept, but from what I know it is the three components that make up every being.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("Our body. The only physical part of the Akh'rah Uthun.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is the reward for a life of faith and service.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is our essence. The spiritual bond that keep the other parts of the Akh'rah Uthun together.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is all we learned in life.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("The dead mourn our tempted existence, and we mourn ourselves.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("Look for it in the eastern part of the city.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("Isn't the palace magnificent to behold? It is so impressive!");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you various gems, pearls or some wonderful jewels. I also change money.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("You can buy and sell small diamonds, small sapphires, small rubies, small emeralds, and small amethysts.");
      continue;
    }
    if(this.matches(input, "pearl")) {
      this.say("There are white and black pearls you can buy or sell.");
      continue;
    }
    if(this.matches(input, "jewel")) {
      this.say("Currently you can purchase wedding rings, golden amulets, and ruby necklaces.");
      continue;
    }
    if(this.matches(input, "talon")) {
      this.say("I don't trade or work with these magic gems. It's better you ask a mage about this.");
      continue;
    }
    if(this.matches(input, "bank")) {
      this.say("We can change money for you.");
      continue;
    }
    if(this.matches(input, "sell") || this.matches(input, "buy") || this.matches(input, "money")) {
      this.say("We exchange gold, platinum and crystal coins.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
