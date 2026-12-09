import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Brasith's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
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

    if(this.matches(input, "name")) {
      this.say("I am Brasith Seedsinger.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("You may buy all the things we grow or gather at this place.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I sell corncobs, cherries, grapes, melons, pumpkins, bananas, strawberries, and carrots.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I can't help you.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("The humans of Carlin at least ry to live in harmony with nature.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I heared only terrible storys about that city.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Their traders seem suspiciously freindly. I don't trust them.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("His house is an impurity in our city in unity with nature.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("This poor humans seems to think he might become one of us by spendig time with us.");
      continue;
    }
    if(this.matches(input, "elf") || this.matches(input, "elves")) {
      this.say("Our race lacks unity, which is a very sad thing. And the differences we have will grow and grow until eventually there is no race left.");
      continue;
    }
    if(this.matches(input, "dwarf")) {
      this.say("They work the earth and claim knowledge about it, but they know only about minerals, not about the life it stands for.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("They are so many, so planless, so divided. They have choosen a path I do not want for my own race");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I don't claim to understand this creatures but sometimes they are more close to the roots than we are.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("The Cenath forgot as many as they learned. I doubt they find the wisdom they are looking for without the things they neglected in their pursuit of knowledge.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("The Kuridai left the true path and can't see their error. Their way of living may have been suitable in the past, but if they don't come back to us, their path will lead into darkness.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("We have still much to learn but we are on the correct path at least.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("The Abdaisim are true to the ways of our race, maybe even more close than we. But by abandoning the other elves they harm themselves more than they know.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They are lost, and if they still exist they are alone in the cold and the darkness.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He thinks that he is incredibly powerful, but his is only the mindless power of destruction.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("We abandoned the gods a long time ago. A short time after they abandoned us.");
      continue;
    }
    if(this.matches(input, "plant") || this.matches(input, "tree")) {
      this.say("Life takes many forms. Plants are a very basic form of life. Its simplicity makes them close to the core of nature.");
      continue;
    }
    if(this.matches(input, "forest")) {
      this.say("The beauty of a forest is something easy to be missed by the unobservant.");
      continue;
    }
    if(this.matches(input, "field")) {
      this.say("With the growth of a community comes the need to 'use' nature rather then to 'flow' with nature. This is sad but necessary.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "food")) {
      this.say("I sell corncobs, cherries, grapes, melons, pumpkins, bananas, strawberries, and carrots.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
