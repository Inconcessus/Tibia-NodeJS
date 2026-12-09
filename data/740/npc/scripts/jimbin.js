import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Jimbin, who runs the Jolly Axeman with his wife Maryza
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job") || this.matches(input, "tavern")) {
      this.say("I'm runing the Jolly Axeman together with my wife Maryza.");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("She's a fine cook; likes it bloddy, though. Humans call her Bloody Mary, but don't mention that to her if you're smart.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Jimbin Luckythroat, son of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is about ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The king orders huge amounts of mushroombeer for festivities.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I supply the army with dwarfish beer to keep morals high.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Hah! He never dares to trespass our realm.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("The general is a fine man. Can drink as much as he wants and still is sober.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Actually I belive it's more than a taverntale.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Bah! Humans, can't stand a drink, jawoll.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The Tibia our race was born into was even more fierce than the world you young ones know.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Silly town. Alcohol is forbidden there and elves visit this town quite often, what certainly suggests nothing good about a town, jawoll.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("Oh well, many hidden places of ancient times appear seemingly out of nowhere in these times.");
      continue;
    }
    if(this.matches(input, "book") || this.matches(input, "cookbook")) {
      this.say("The cookbook? It belongs to maryza. I think she has a few copies for sale.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I can offer you beer ... or water if you are sick.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("Ask my wife Maryza for food.");
      continue;
    }

  }

}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "I am sorry, but you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe later.";
}

NPCScript.prototype.onFocus = function(player, input) {

  // Only answers when addressed by name
  if(!this.matches(input, "jimbin")) {
    this.say(`Talking to me, ${player.getName()}?`);
    return null;
  }

  this.say(`Welcome to the Jolly Axeman, have a good time, ${player.getName()}!`);

}

NPCScript.prototype.onBusy = function(player, input) {

  if(!this.matches(input, "jimbin")) {
    this.say(`Talking to me, ${player.getName()}?`);
    return;
  }

  this.say(`Gimme a minute, ${player.getName()}.`);

}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Come back if you enjoyed my tavern, if not ... well, get eaten by a dragon, jawoll.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Come back if you enjoyed my tavern, if not ... well, get eaten by a dragon, jawoll.");
}

export { NPCScript };
