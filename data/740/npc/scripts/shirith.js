import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Shirith's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, item) {
  return "I would sell you a key for 50 gold, ok?";
}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Ok, then not.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the overseer of the mines.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am called Shirith Blooddancer.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I think those humans are trespassing elven teritory far too often.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is far away as all humans should be.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("If it comes to trade, I can respect those merchants. As long as they leave as soon as they finished buisness, that is.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("We don't need him or any other ambassador here.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("As a post officer he has some use ... as a troll has some use for mining.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("We are a superior race, indeed.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("They could be of ... some use.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("Humans are more annoying than our trolls.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("We give these useless creatures a reason to live by serving us.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("They think they are better then us.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("We keep this society running. Without our tools and work our case would be a lost one.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("They could do more for us if they would try more hard.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("Let them go, we don't need them.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("Who needs dreamers in these days?");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He should be destroyed.");
      continue;
    }
    if(this.matches(input, "mines")) {
      this.say("We hardly get the ore we need. The worthless trolls are lazy workers. I keep them locked up the whole time.");
      continue;
    }
    if(this.matches(input, "locked")) {
      this.say("I keep the keys to the mines.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Nonsense.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Trolls are boring, I have no news to tell.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
