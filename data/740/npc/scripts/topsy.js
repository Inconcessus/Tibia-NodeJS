import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VialBuyback } from "#npc/npc-trait-vial-buyback.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Topsy's lightweight conversation script.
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
    return "Here you are. There is a deposit of 5 gold on the vial.";
  }

  return Trader.prototype.tradeSuccess.call(this, player, item);
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, dear ${player.getName()}. How can I help you?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye. Do come again!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I sell blank runes, life and mana fluids - your best friends in any dungeon!");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I'm selling life and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "rumour") || this.matches(input, "gossip") || this.matches(input, "news")) {
      this.say("I'm all ears");
      return this.rumourState;
    }
    if(this.matches(input, "deposit") || this.matches(input, "vial") || this.matches(input, "flask")) {
      this.say("I will pay you 5 gold for every empty vial. Ok?");
      return this.vialDepositState;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I'm just wonderful - thank you for asking.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Topsy.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time waits for no one! Not even you, sweetheart, so please do hurry up.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I'd love to help, but I have a business to run - I am busy busy busy!.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Better buy and charge a lot of runes before facing any monster.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons - dank cold places if you ask me. They lead to rusty armour, severe colds and death ... on the other hand you use a lot of runes there ... so just think about the treasures you'll surely find there.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("The Thais sewerage system is a model of modern rat breeding and for some reason is very popular with young adventurers such as yourself.");
      continue;
    }
    if(this.matches(input, "boss")) {
      this.say("I had one once. He should have bought better armour. Actually - he's upstairs.");
      continue;
    }
    if(this.matches(input, "thank", "you")) {
      this.say("Oh, such a sweetie ... and so polite. I thought politeness was out of fashion, these days.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("Gods - if we didn't have them, we would have invented them.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("<mutters> Here we go again  ... Hail to King Tibianus! ... Don't make me do that again!");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Ah, such a sweetie.  A simple man, with simple tastes and a simple mind.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("Bless him, he stood, he fought, and then left his sanity on the battlefield.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("Ah yes ... Gorn ... the used-cart salesman of scrolls.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("I can't tell much about that old monk.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He wanted to be the court jester but got upset when people laughed at him");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I went there on holiday once. Just goes to show that women are much better at running a place than men. King Tibianus could learn a thing or two from Queen Eloise.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Wrong shop - go to my sister, silly!");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Magic will only protect you - a rune and some magic fluids.");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("There is a power struggle between Venore and Thais.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("There is talk of a rebellion in Venore to gain independence from the Oppressor - I mean - King of Thais - it can only help business.");
      continue;
    }
    if(this.matches(input, "quest")) {
      this.say("I sell magic stuff, my dear. If you want a quest, you've come to the wrong shop.");
      continue;
    }
    if(this.matches(input, "spells")) {
      this.say("You never know when you run out of mana. All the more reason to buy some good runes or fluids.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("You should ask this guy Oswald about him ... or other pointless rumors.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Some call her the preying mantis - apparently she has killed over a dozen husbands already.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("A marvellous city! Modern! Prosperous! Thais could learn a thing or two from Venore");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Who knows what the old man is up to in his hideout when no one is watching?");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Ah Knight ... can't expect much from those guys.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("I only heared rumours about him, isn't he a hermit somewhere in the north?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("If you want to find out about excalibug you should ask the more sinister characters in Thais not a respectable woman like myself!");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("I have never seen him at all. I only heared hes kind of the townsguards chief or such.");
      continue;
    }
    if(this.matches(input, "ardua")) {
      this.say("What a strange woman. She lingers in our shop now and then ... I wonder what shes up to.");
      continue;
    }
    if(this.matches(input, "partos")) {
      this.say("I heared he was a thief. Good thing he was caught.");
      continue;
    }
    if(this.matches(input, "gamel")) {
      this.say("He hung around with that partos a lot. I wouldn't be suprised if he's a thief too. He is not allowed to enter our markethall.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm selling life and mana fluids, blank runes and spellbooks.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("I sell blank runes.");
      continue;
    }
    if(this.matches(input, "gamon")) {
      this.say("I think he is a spy ... so I smile at him the whole day. He won't get anything out of me!");
      continue;
    }

  }

}

NPCScript.prototype.rumourState = function*() {

  yield;
  this.say("Really? Tststs.");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("My apologies, but I really must talk to this customer first. Sugar, I am busy with a customer at the moment. Please have some patience.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
