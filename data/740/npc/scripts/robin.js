import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Robin's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ah, a visitor. Greetings ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Farewell.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the Chief Huntsman of Thais.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Robin. Some call me Rob, others Woody.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time... it's running that fast when you are as old as me.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I am his Master of the Hunt as I was his father's Master of the Hunt.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("I am his Master of the Hunt as I was his father's Master of the Hunt.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("My buddy Quentin is getting old, too. Things were different in our youth.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("So young and so beautiful! She makes even an old man as me... uhm... feel a bit younger again.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("Another one of a few friends of my youth who's still left.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "general")) {
      this.say("These kids call themselves an army... In the old times we had a REAL army, I tell ya...");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A misguided follower of evil.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("I have not much use for heavy armor.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("Sells a lot of useful stuff that guy. I rember the days when we were so poor that we could not afford anything the former owner offered.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("Ah, I love that hut. I liked it as it was Iwan's hut, I loved it as it was Pridence's hut, and I think I will never stop to love this place.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("A master, or better mistress, of the bow. But with her big feet she just chases all game away.");
      continue;
    }
    if(this.matches(input, "muriel") || this.matches(input, "sorcerer")) {
      this.say("These mages still give me shivers. I remember the first time this Ferumbras guy showed his ugly face here.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Can you imagine this youngster handles a guild? Ah, come on.");
      continue;
    }
    if(this.matches(input, "marvik") || this.matches(input, "druid")) {
      this.say("Druids have their ways with nature, but they would rather cuddle a bear than hunting it.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Such guys don't live long. The grandfather of our king had a new jester every season.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("I hardly know him.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("Oh, what a charming young man. He's often here asking me about my youth and the people I met in my life.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("The farmers are fine fellows.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Crunor gives and takes. That is his way. As long as we don't hunt more then we need we are at balance with Crunor.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Can you imagine his father was such a fine guy? A shame what his son has become.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I don't like swords in general.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News? In the woods I learn nothing of importance to the world.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Learn some patience ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
