import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Oswald's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, hello ${player.getName()}. What is it?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Finally!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("If there weren't so many people harassing me, life could be great.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Hey, I am not a shopkeeper, I am an important man!");
      continue;
    }
    if(this.matches(input, "harassing")) {
      this.say("You need not ask me about that, you are perfect in that.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am honored to be the assistant of the great, the illustrious, the magnificent Durin!");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Just between you and me, he can be quite a tyrant.");
      continue;
    }
    if(this.matches(input, "important")) {
      this.say("I am honored to be the assistant of the great, the illustrious, the magnificent Durin!");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Oswald, but let's proceed, I am a very busy man.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It is nearly tea time, so please hurry!");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("AHHHH!!! WHERE??? WHERE???");
      continue;
    }
    if(this.matches(input, "rumour") || this.matches(input, "gossip") || this.matches(input, "news")) {
      this.say("You know a rumour? TELL ME! TELL ME! TELL ME!");
      return this.rumourState;
    }
    if(this.matches(input, "help")) {
      this.say("I inform higher officials of your need... sometimes.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("If you want to see dungeons just don't pay your taxes.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Our sewer system is very modern, but crowded with rats and wannabe heroes.");
      continue;
    }
    if(this.matches(input, "assistant")) {
      this.say("I have a job of great responsibility, mostly I keep annoying persons away from my boss.");
      continue;
    }
    if(this.matches(input, "annoying")) {
      this.say("You better don't ask, you wouldn't like the answer.");
      continue;
    }
    if(this.matches(input, "thank", "you")) {
      this.say("You are... uhm... welcome. Are you finished already?");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I think the gods are too busy to care about us mortals, hmm... that makes me feel godlike, too.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Ah, yes, yes, hail to King Tibianus! Long live the king and so on...");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A simple shopkeeper with minor intelligence.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("What do you expect from ex-soldiers? He is nuts! Hacked on the head far too often.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He sells his scrolls far too expensive.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("I heard he was a ladies' man in younger days. In our days he is rumoured to wear women clothes now and then.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Isn't he the artist formerly known as the prince?");
      continue;
    }
    if(this.matches(input, "mud")) {
      this.say("I heared Sam dated a female mud-wrestler once.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("It's rumoured that Sam does not forge all weapons himself, but buys them from his cousin, who is married to a cyclops.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I overheard a conversation of officials, that magic will be forbidden soon.");
      continue;
    }
    if(this.matches(input, "power") || this.matches(input, "rebellion")) {
      this.say("There are people who talk about a rebellion against King Tibianus.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I was told sometimes that sorcerers are toasted by misfired spells of their own.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("He is rumoured to summon kinky demons to... well you know.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("They say she killed over a dozen husbands already.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Who knows what this old man is up to in his hideout when no one is watching?");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("I was told he lost a body part or two in duels... if you know what I mean.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Some say he is Ferumbras in disguise.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It's beyond all doubt that certain sinister elements in our city have certain knowledge about this myth.");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("I never found any rumour concerning him, isn't that odd?");
      continue;
    }
    if(this.matches(input, "ardua")) {
      this.say("She's a bitch, trust me. She was the girlfriend of the evil Partos some time ago.");
      continue;
    }
    if(this.matches(input, "partos")) {
      this.say("What a shame. He claimed to be the king of thiefs and was caught stealing some fruit.");
      continue;
    }
    if(this.matches(input, "gamel")) {
      this.say("This man lives in the darkness like a rat and is also as handsome as one of them. He surely is up to no good and often consorts with sinister strangers.");
      continue;
    }
    if(this.matches(input, "sinister", "strangers")) {
      this.say("Just last week a one eyed man, who had a room at Frodo's, met him in the middle of the night.");
      continue;
    }
    if(this.matches(input, "goshnar")) {
      this.say("They say he isn't truly dead. He was... or is a necromant after all.");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("You are not the first one to ask about that. Am I the only one that preferes wine to such disgusting stuff?");
      continue;
    }

  }

}

NPCScript.prototype.rumourState = function*() {

  yield;
  this.say("Fascinating! Absolutely fascinating!");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Be patient, draw a number, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Good bye, and don't come back too soon.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye, and don't come back too soon.");
}

export { NPCScript };
