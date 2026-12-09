import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Aldo's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Here. I hope that's it now.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "At last, someone poorer than me.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Good decision!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Just great, another ... 'customer'. Hello, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("That's music in my ears.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I'm Aldo. No one calls me 'lucky Aldo' though, guess why!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a salesman, I sell headgear ... uhm ... oh well, and shoes.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am damned to sell headgear, trousers, and shoes for the rest of my life.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Is it time for lunch already? Hey, stop making fun of me!");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("One day I will sell the king a pair of shoes made by me and will get out of that stinky hole I live in and my family will never find me. HE, HE!");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("So many feet ... so many ... a nightmare!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Can't be worse than my wife.");
      continue;
    }
    if(this.matches(input, "wife")) {
      this.say("Leave me alone with her while I am working at least. My only pleasure around here!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I have other stuff to worry about, like paying my bills.");
      continue;
    }
    if(this.matches(input, "bill")) {
      this.say("Yes, I have to pay o lot of bills, and some georges, and a john, and several steves.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I will never in my life make it there.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I doubt I will ever see much of it. It's like i am cursed to haunt this site here for the rest of my life.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("A city ruled by women!? Could anything be worse?");
      continue;
    }
    if(this.matches(input, "amazon")) {
      this.say("I heard that chicks wear some revealing pieces of armor!");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("Hey, I am a man. Look for some women to share gossip.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("My boss, an evil slaver of good people like me.");
      continue;
    }
    if(this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I am damned to sell headgear, trousers, and shoes for the rest of my life.");
      continue;
    }
    if(this.matches(input, "headgear")) {
      this.say("We have leather helmets and studded helmets.");
      continue;
    }
    if(this.matches(input, "shoes")) {
      this.say("<sigh> We sell leather boots and sandals.");
      continue;
    }
    if(this.matches(input, "trouser")) {
      this.say("We offer leather legs and studded legs.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Yes, yes, I can only talk to one after the other! You will have to wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Yeah, get lost.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Yeah, get lost.");
}

export { NPCScript };
