import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Snake Eye's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "What? You don't have the money. You crook. Get lost.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "OK, then not.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hi ${player.getName()}. Come in and have a drink.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getSex().isFemale() ? "Get lost, stinky dragon." : "Bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "copper", "key") || this.matches(input, "key")) {
      if(gameServer.world.exchangeSystem.hasItems(player, 2089, 1)) {
        this.say("Hmmm. A copper key. You should ask H.L. about it.");
      }
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Well, I'm the boss of this tavern.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I'm Snake Eye.");
      continue;
    }
    if(this.matches(input, "eye") || this.matches(input, "snake")) {
      this.say("Well, I had a dispute with a snake once. And the snake won. Bit my left eye out. Therefore, Snake Eye.");
      continue;
    }
    if(this.matches(input, "boss")) {
      this.say("Yeah. I'm the boss. So don't bother me.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("It's a great tavern. No closing time. No problems with kings or other rulers. Best place in Tibia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("There's already too much order in Tibia. We don't need kings or whatever.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "ruler")) {
      this.say("We don't need one.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("We don't need him.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Go and get a watch.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The Gods of Tibia! What a crap! It's all superstition!");
      continue;
    }
    if(this.matches(input, "crap")) {
      this.say("Crap. Crap! CRAP! It's all CRAP!");
      continue;
    }
    if(this.matches(input, "superstition")) {
      this.say("Believe me! There are no gods.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("He's the worst. The so called god of the dwarfs. I don't believe it. It's all crap.");
      continue;
    }
    if(this.matches(input, "steve") || this.matches(input, "guido") || this.matches(input, "stephan")) {
      this.say("Never heard of him.");
      continue;
    }
    if(this.matches(input, "cip")) {
      this.say("Cip sux!");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("In the beginning, it was a nice encampment. Now it's an overcrowded, polluted city. I hate it!");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I've never been there. Don't know anything about it.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("Kazordoon is alright. Except the dwarfs. I don't like them. But the mountains are a good place. Been there once.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("I've never been there. I don't like the elves anyway.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("That's a place for wealthy toffs!");
      continue;
    }
    if(this.matches(input, "wild", "warrior")) {
      this.say("There are a lot of wild warriors around. They built this camp.");
      continue;
    }
    if(this.matches(input, "camp")) {
      this.say("Well, the real wild warriors don't live here. They hide in the woods.");
      continue;
    }
    if(this.matches(input, "hide")) {
      this.say("Well. I know of a small camp to the south.");
      continue;
    }
    if(this.matches(input, "south")) {
      this.say("It's abandoned. But I bet that something is hidden there!");
      continue;
    }
    if(this.matches(input, "hidden")) {
      this.say("Go and find out yourself. You can tell me if you find something.");
      continue;
    }
    if(this.matches(input, "h", "l") || this.matches(input, "hl")) {
      this.say("He is a wild warrior. Nobody knows his real name. We just call im H.L. You can find him in the small armory shop.");
      continue;
    }
    if(this.matches(input, "wood")) {
      this.say("It's the best place to live. By the way, there's an old wild warrior building to the southwest. It might be interesting for you.");
      continue;
    }
    if(this.matches(input, "building")) {
      this.say("Go and ask H.L. about it.");
      continue;
    }
    if(this.matches(input, "buy")) {
      this.say("Do you want to eat or drink?");
      continue;
    }
    if(this.matches(input, "eat")) {
      this.say("Ok, I have fish, meat, and bread. What do you want?");
      continue;
    }
    if(this.matches(input, "drink")) {
      this.say("I can offer you beer, wine, and water. Water is for free.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Hang on a second, ${player.getName()}. I'm talking!`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say(player.getSex().isFemale() ? "Get lost, stinky dragon." : "Bye");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say(player.getSex().isFemale() ? "Get lost, stinky dragon." : "Bye");
}

export { NPCScript };
