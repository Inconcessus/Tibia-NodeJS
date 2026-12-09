import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VOCATION } from "#player/vocation.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Donald McRonald's lightweight conversation script.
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

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Here you are.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You have no spider that died recently.";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "Hmpf.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(player.getVocation().isBaseVocation(VOCATION.DRUID)
    ? `Hello, Druid ${player.getName()}!`
    : `Hmmm, well, hello ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getVocation().isBaseVocation(VOCATION.DRUID)
    ? `May Crunor bless you, Druid ${player.getName()}!`
    : "Yes, bye!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "My wife and I run this farm as good as we can." : "I run a farm, what else?!");
      continue;
    }
    if(this.matches(input, "wife")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "Sherry is my beloved wife." : "Sherry is my wife.");
      continue;
    }
    if(this.matches(input, "donald")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "I was named Donald, like my grandfather." : "I am Donald.");
      continue;
    }
    if(this.matches(input, "farm")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "It's a hard but rewarding task to run this farm." : "It is my farm, yes.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "My name is Donald McRonald, noble druid." : "Donald McRonald.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "Unfortunately I can't help you with that, noble druid." : "Who cares?");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.SORCERER) ? "I dont trust sorcerers like you." : "I dont trust sorcerers.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.KNIGHT) ? "Knights like you always feel superior to us farmers." : "Knights always feel superior to us farmers.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say(player.getVocation().isBaseVocation(VOCATION.DRUID) ? "Druids like you are a great help for us, they know much about nature." : "Druids are a great help for us, they know much about nature.");
      continue;
    }
    if(this.matches(input, "weather")) {
      this.say("Weather is good enough to work on the fields.");
      continue;
    }
    if(this.matches(input, "crops")) {
      this.say("It is hard to grow but worth the effort.");
      continue;
    }
    if(this.matches(input, "field")) {
      this.say("My fields are enchanted by the druids and the wheat grows very quickly.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("The city is to the north.");
      continue;
    }
    if(this.matches(input, "mill")) {
      this.say("I somtimes have to bring the wheat there.");
      continue;
    }
    if(this.matches(input, "spooked")) {
      this.say("I dont know.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King Tibianus is our king.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("Frodo? He is a friend of mine.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("He ignores us and we ignore him.");
      continue;
    }
    if(this.matches(input, "bloodblade")) {
      this.say("A general in the army.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Too noble to care about us.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("Hardly know him.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A blacksmith, eh?");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("A generous person.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("She has a good soul.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you wheat, cheese, carrots, and corncobs.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Are you looking for food? I have wheat, cheese, carrots, and corn to sell. If you want to sell bread, talk to my wife, Sherry.");
      continue;
    }
    if(this.matches(input, "bread")) {
      this.say("If you want to sell bread, talk to my wife, Sherry.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hmm, I'm busy ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("?");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("?");
}

export { NPCScript };
