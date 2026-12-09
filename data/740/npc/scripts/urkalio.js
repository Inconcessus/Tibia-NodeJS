import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Urkalio's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I guess you run out of money. Leave before I run out of patience.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Don't waste my time, kid.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the pits of the Hard Rock Tavern, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Have a good fight, ${player.getName()}.`);
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "tavern")) {
      this.say("I am responsible for the Hard Rock Pits Tavern.");
      continue;
    }
    if(this.matches(input, "upper", "part")) {
      this.say("If you can't stand some blood and battlecrys, just go upstairs.");
      continue;
    }
    if(this.matches(input, "pits")) {
      this.say("Choose your enemies with care.");
      continue;
    }
    if(this.matches(input, "asrak")) {
      this.say("He's the best. To be the man, you'll have to beat the minotaur, so to say. Not that you could provoke him to a fight at all.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Urkalio.");
      continue;
    }
    if(this.matches(input, "maria")) {
      this.say("She's kind of my boss.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("No clue, it's equally dark down here at any time.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Down here everyone is king as far as where his weapons reach.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("A shame they don't visit our pits for some training.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("THAT would be some attraction down here.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I would love to see that weapon in a fight.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Such a boring city. I wonder why anyone would live there.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Sooner or later everyone comes here, so why bother to travel.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I don't care about their 'independence war'.");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("Some came here to challenge the local champions. I can't say I was impressed by their skills. However, they took a few heads as trophies.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I bet you want to hear about those swampelves from Shadowthorn.");
      continue;
    }
    if(this.matches(input, "swampelves")) {
      this.say("If they want a fight that bad, why don't they just come here and fight in the pits?");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell food and drinks for the hungry and thirsty.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("I have cookies, bread, cheese, ham, and meat.");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("So do you want beer, wine, lemonade, or ... uhm ... water?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hey, some patience, ${player.getName()}. You'll be served soon enough.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("We're some hasty one, aren't we?");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("We're some hasty one, aren't we?");
}

export { NPCScript };
