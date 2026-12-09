import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { MoneyChanger } from "#npc/npc-trait-money-changer.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Briasol's lightweight conversation script.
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
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Asha Thrazi.");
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
    if(this.matches(input, "job")) {
      this.say("I am a jeweller and exchange money.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Briasol Crithanath.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I don't know the time, sorry. I do not care for this concept. Watches are your master, they tell you what to do and when.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Our lifespan is longer then that of other races. We should keep that in mind everytime.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("They live that long and make not much out of it.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("I mourn them. As soon as you get to know one he's dead.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("We take care of them, give them shelter, and a reason to live.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is a quite lovely city, given that its a city of humans.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais has a high demand on the jewelry that I craft.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The tradesmen of Venore offer high prices for my wares.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("I have only little dealings with him.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("I only talk to him when I send a parcel to one of my customers in a far away city. He seems friendly and is a bit eager to please.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("They are the ones responsible for most of the magic and the like in this town.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("Our caste are workers out of passion.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("They hunt for us and patrol the woods.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("I don't know much about them.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They are lost in time.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He will be gone sooner or later.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Gods are eternal. They learn so much in their existence.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It's a weapon of times long gone. It's lost for our time.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I know nothing of importance.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer")) {
      this.say("I can sell gems, pearls, and jewels.");
      continue;
    }
    if(this.matches(input, "gem")) {
      this.say("You can buy and sell small diamonds, sapphires, rubies, emeralds, and amethysts.");
      continue;
    }
    if(this.matches(input, "pearl")) {
      this.say("I have white and black pearls for sale, but you also can sell me some.");
      continue;
    }
    if(this.matches(input, "jewel")) {
      this.say("You can purchase our fine dwarfish wares like wedding rings, golden amulets, and ruby necklaces.");
      continue;
    }
    if(this.matches(input, "talon")) {
      this.say("We don't trade with them.");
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
  this.say(`In a few heartbeats I will have time for you ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
