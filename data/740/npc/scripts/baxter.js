import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Baxter's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here is your reward. You will become a great warrior some day.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Look like it wasn't as dead as you thought ... it's gone.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Come on. Don't waste my time with your jests.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.onFocus = function() {
  this.say("LONG LIVE KING TIBIANUS!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The thief he caught is the one thing he will be drawn out on
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("It is rumoured that Ferumbras is planning a new attack on town.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am healthy and vigilant.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Visit Tibia's shopkeepers to buy their fine wares.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("King Tibianus III is our wise and just leader!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a proud member of the king's army. It is my duty to guard the castle.");
      continue;
    }
    if(this.matches(input, "red", "guard")) {
      this.say("They are our special forces. Some serve as cityguards, others as secret police.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("The best sorcerers, paladins, knights, or druids of our forces are choosen to serve as silver guards. They are the bodyguards of the king.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("Our brave army, which protects our city, consists of three battlegroups.");
      continue;
    }
    if(this.matches(input, "battlegroup")) {
      this.say("There are the dogs of war, the red guards, and the silver guards.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("His Royal Highness ordered the castle to be open for all his subjects.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("We all live under the benevolent guidance of our king.");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("They are our main army.");
      continue;
    }
    if(this.matches(input, "secret", "police")) {
      this.say("Ask a higher offical about that.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("Now that the king returned, we will clean the city from all scum.");
      continue;
    }
    if(this.matches(input, "scum")) {
      this.say("To much scum roams our streets in our days, the red guards will take care of them.");
      continue;
    }
    if(this.matches(input, "stutch") || this.matches(input, "harsky")) {
      this.say("He is soldier in the silver guard.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("The royal jester. I dont think he is funny.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("He is a fine blacksmith. Almost all our weapons are made by him.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("An old friend of mine. He was once a great warrior and adventurer, now he is running a shop.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He was one of the king's best generals, now he is a bit ...uhm... forgetful.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Gorn and I searched for this weapon in the darkest corners of each dungeon, but found nothing.");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("This man is paranoid, but I guess that is useful in his job.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("There is almost nothing known about that organization.");
      continue;
    }
    if(this.matches(input, "work") || this.matches(input, "mission") || this.matches(input, "quest")) {
      this.say("We have a rat problem in the sewers. In the name of our glorious king I am paying 1 blinking piece of gold for every freshly killed rat you bring to me.");
      continue;
    }

    if(this.matches(input, "partos")) {
      this.say("He was wanted for a long time and got caught stealing some time ago.");
      return this.partosState;
    }

  }

}

NPCScript.prototype.partosState = function*() {

  /*
   * NPCScript.partosState
   * What Partos was caught over, for whoever asks the one follow-up that interests him
   */

  if(this.matches(yield, "fruit")) {
    this.say("I understand he was stealing some fruit, he is obsessed with, and got incautious.");
    return this.baseState;
  }

  this.say("What has this to do with this Partos guy?");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Cant you see I am busy, eh?!.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("What a lack of manners!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("What a lack of manners!");
}

export { NPCScript };
