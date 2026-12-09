import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bonifacius's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Oh, I'm sorry, but I can't give you credit.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Don't you like my wares?.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Thousands greetings, ${player.getName()}. How may I help you?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("May the gods bless your travels.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Bonifacius.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell delicious food. May I be at your service?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Our wise king, Tibianus, be praised!");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Our wise king, Tibianus, be praised!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I am glad about their healthy appetite.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Is that a new, exotic vegetable?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Uh, I hate bugs of all kind.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("We recive food from thais with every arriving ship.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world provides us with all kinds of delicious food.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("We do not buy any wares there. Our food is of high quality, Thaian origin.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Our climate is quite rough, so we can only grow wheat here, but no fruits.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I heard the corn prices in Thais are going to be increased.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "offer") || this.matches(input, "food")) {
      this.say("I can offer you meat, salmons, fruits, cookies, rolls, eggs, and cheese.");
      continue;
    }
    if(this.matches(input, "fruit")) {
      this.say("I have oranges, bananas, grapes, pumpkins and melons. What do you want?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I am deeply sorry, I am busy right now. I'll tell you when I'm done ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
