import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const HENGIS_DEATH = Object.freeze([ "died", "killed", "dead", "death", "slain" ]);
const CYCLOPS_DEATH = Object.freeze([ "killed cyclops", "slain cyclops", "cyclops slay", "cyclops kill" ]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Frodo's lightweight conversation script.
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

  /*
   * NPCScript.onFocus
   * Greets the player using the source NPC's greeting.
   */

  this.say("Welcome to Frodo's Hut. You heard about the news?");

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Uses the source NPC's farewell.
   */

  this.say("Please come back from time to time.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Handles the conversational keywords from Frodo's source XML.
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Just call me Frodo.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the owner of this saloon. I call it Frodo's Hut. I am also selling food.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Some travelers from Edron told about a great treasure guarded by cruel demons in the dungeons there.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you bread, cheese, ham, or meat.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      if(player.getSex().isFemale()) {
        this.say("A very noble lady.");
      } else {
        this.say("Just between you and me: What a babe!");
      }
      continue;
    }
    if(this.matches(input, "hengis", "wulfson")) {
      this.say("He is a great bard. He often graced my hut with his presence, songs, and rhymes. I wonder what happened to him lately.");
      return this.hengisState;
    }
    if(this.matches(input, "saloon")) {
      this.say("I am the owner of this saloon. I call it Frodo's Hut. I am also selling food.");
      continue;
    }
    if(this.matches(input, "hut")) {
      this.say("I hope you like it.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is exactly ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Oh, our beloved king! Thanks to him, alcohol is so cheap.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He hardly visits my humble tavern.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("Too disciplined to enjoy life.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Hehe. Great customers.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Uhm, do not mention him. It may scare customers away.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Harkath Bloodblade is the royal general.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A loud neighbour, I get a lot of complaints about him.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("I don't know where he gets these fluids. If I could sell them here, the hut would be crowded.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("Many of his customers visit my Hut, too.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Can you believe that she actually told her guildfellows that alcohol is a bad thing?");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Muriel has never visited this place.");
      continue;
    }
    if(this.matches(input, "lungelen")) {
      this.say("A sorceress, you can find her in their guild sitting befor a book - always!");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("The knights have sometimes parties here after some arena fights.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Marvik seldom leaves his guildhall at all.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("I am trying to hire him for an evening or two.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("He's able to drink a bottle or two.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("I hate him. Each of his visits here ends with a bar brawl.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "mcronald")) {
      this.say("The McRonalds are a nice couple. Donald is a dear friend of mine.");
      continue;
    }
    if(this.matches(input, "donald")) {
      this.say("He is a little shy. In his youth he dreamed to become a druid.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("I overheared some conversations about his evilness. That's enough to hope, that I never ever meet him.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Nothing more than a tale for warriors.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Here in Thais is the center of Tibia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Come on! You know that our world is called Tibia.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Many travellers tell funny stories about all the emancipated women in this northern town.");
      continue;
    }
    if(this.matches(input, "rain", "castle")) {
      this.say("The king's residence has been renovated lately.");
      continue;
    }
    if(this.matches(input, "galuna")) {
      this.say("She makes excellent arrows and bows.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("I think some time ago a stranger from Fibula with that name stayed here for some nights.");
      continue;
    }
    if(this.matches(input, "todd")) {
      this.say("That fellow is filthy rich. He rented a room upstairs for months in advance and always orders the best beer and wine i serve.");
      continue;
    }
    if(this.matches(input, "rumors")) {
      this.say("Some travelers from Edron told about a great treasure guarded by cruel demons in the dungeons there.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you bread, cheese, ham, or meat.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "satanic")) {
      this.say("Hmm, I have heard of a 'satanic influence' theory by someone called Newton or something like that... Maybe there's more in the Royal Archives.");
      continue;
    }
    if(this.matches(input, "cropwell") || this.matches(input, "alistair")) {
      this.say("No idea who that is, but maybe you'll find something in the Royal Archives...");
      continue;
    }
    if(this.matches(input, "archives")) {
      this.say("Oh, the Royal Archives are in Rain Castle!");
      continue;
    }
    if(this.matches(input, "dungeon") || this.matches(input, "graveyard")) {
      this.say("Ah yes, the graveyard dungeon. All I know is this riddle: His Grave to the south, the tree above, his soul in the shade. No idea what that means, though!");
      continue;
    }
    if(this.matches(input, "riddle")) {
      this.say("I heard it when I was a child.");
      continue;
    }
    if(this.matches(input, "sunset", "homes")) {
      this.say("The sunset homes are a block of flats south of the harbour.");
      continue;
    }
    if(this.matches(input, "one", "eyed", "stranger")) {
      this.say("Yes, I remember him. His name was Berfasmur.");
      continue;
    }
    if(this.matches(input, "berfasmur")) {
      this.say("Sorry, he spoke only very little. I know nothing more about him.");
      continue;
    }

  }

}

NPCScript.prototype.hengisState = function*() {

  while(!HENGIS_DEATH.includes(yield)) {
    continue;
  }

  this.say("Oh, by the gods! What do you say happened to him?");

  while(!CYCLOPS_DEATH.includes(yield)) {
    continue;
  }

  this.say("That's horrible! I am in grief. I will never hear his songs again. I will even miss that strange rhyme he was obsessed with.");

  while((yield) !== "rhyme") {
    continue;
  }

  this.say("He recitated it that often that I learned it by heart myself. I would recitate it, but I am not skilled in that kind of things.");

  while((yield) !== "recitate") {
    continue;
  }

  this.say("Uhm. If you insist, but I am so awful. I will stop now and then and wait, so you can tell if I should proceed, ok?");

  while((yield) !== "yes") {
    continue;
  }

  this.say("Well ok, but don't blame me. Chhrrr... chhrrrr,... it goes like this... chhrrr: and when the dead feast at midnight...");

  while((yield) !== "proceed") {
    continue;
  }

  this.say("... the ancient enemy will no longer guard the place of his unlucky heir and the living will walk the paths of the old way...");

  while((yield) !== "proceed") {
    continue;
  }

  this.say("... Death awaits the greedy and the brave alike and many will be mourned until the long lost treasure is unearthed.");

  while((yield) !== "proceed") {
    continue;
  }

  this.say("That's all. He recitated it when he was in one of his melancholy moods.");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute, ${player.getName()}. I'll be with you in no time.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
