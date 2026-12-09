import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Norbert's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "And here you are.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "What a pity, perhaps next time.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getLevel() > 40) {
    this.say(`Wow! The great ${player.getName()} visiting our shop! LOOK PEOPLE, LOOK HERE!.`);
  } else {
    this.say(`Welcome, ${player.getName()}.`);
  }
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye, bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Norbert.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a salesperson here, but one day I might become a tailor, or a supermodel perhaps!");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell very stylish clothes indeed.");
      continue;
    }
    if(this.matches(input, "clothes")) {
      this.say("I have wonderful jackets, coats, lovely doublets, even warlike leather armor, and impressive studded armor.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now it's ${gameServer.world.clock.getTimeString()}. Did you notice this is a xelor watch I am wearing?`);
      continue;
    }
    if(this.matches(input, "xelor")) {
      this.say("Xelor, the dwarf of the chromancers guild, makes the most stylish watches in all the land.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Even the king of Thais, blessed be his name, can't buy a better wardrobe then ours.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I don't think they dress that well.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Those evil mages dress so ugly.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I fear such a weapon will ruin a silk shirt with one blow.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thaian wear is not that stylish anymore.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Our tailors are influenced by styles of the whole known world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Women could do better then to wear armor. Women in leather scare my in particular.");
      continue;
    }
    if(this.matches(input, "hugo") || this.matches(input, "chief")) {
      this.say("He's our boss, a great tailor and designer.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("I heared the colour of the next season will be orange.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell very stylish clothes indeed.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me another minute with this customer here, dear ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
