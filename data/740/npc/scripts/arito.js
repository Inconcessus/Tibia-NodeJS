import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Arito's lightweight conversation script.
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

NPCScript.prototype.onFocus = function() {
  this.say("Be mourned, pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Do visit us again.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the owner of this tavern.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("This tavern is called the 'Old Scarab's Shell'.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Arito.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("Blessed be our saviour.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("A foolish king who resides over foolish mortals.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Our army is strong and unyielding.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("This servant of evil won't even dare to enter our city and to call the wrath of our pharaoh upon him.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("In the arena life challenges death. Death will be victorious in the end, but in the meantime there is much for the living to learn in preparation.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Our pharaoh does not have any use for such a weapon. Powerful though it may be, it is nothing compared to his divine power.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is the capital of an insolent realm. Its people embrace life without understanding the alternative.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Why, this is our world of course.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is the twin sister of Thais. Another city that has not found the true path yet.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I've heard some blasphemous adventurers have excavated one of the ancient burial sites in the desert.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This is our continent. Ankrahmun is its biggest and most marvelous city.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("A city of the lost.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("I know little about his heretic teachings.");
      continue;
    }
    if(this.matches(input, "ankrahmun") || this.matches(input, "city")) {
      this.say("Our city is a marvel. It is the envy of the whole world.");
      continue;
    }
    if(this.matches(input, "arkhothep")) {
      this.say("Our pharaoh is our father, shepherd and teacher.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Mortality keeps us from finding our way to ascension.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("For us mortals ascension is but a distant dream.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("The Akh'rah Uthun is what constitutes our self.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("The Akh is our body, both in death and in life.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is a blessing.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is our lifeforce. It is the source of our inner light.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is what we learn and remember.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("Mortality is a curse. That is why mortals have to be mourned.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The residence of our beloved pharaoh can be found to the south of the arena.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple is to the east, not far from the shore.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "offer") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you bread, cheese, ham or meat.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Looking for food? I have lemonade, wine, water, bread, cheese, ham, meat and fish.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please show some patience, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Please visit us again.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Please visit us again.");
}

export { NPCScript };
