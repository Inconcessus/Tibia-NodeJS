import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Leeland's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}. Make sure to visit my shop.`);
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Slim, Leeland Slim.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the owner of the Useful Things Warehouse.");
      continue;
    }
    if(this.matches(input, "warehouse")) {
      this.say("I offer many things. Actually I am sure you will find something you have desired for a long time.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("So it is a watch you need? Make sure to buy one downstairs.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Do I hear envy in your voice? Is it that you realy want? To be ... king? Well, one never knows ... perhaps you find something royal in my warehouse.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Your question suggests you are interested in military? I am sure you will find something interesting in my warehouse.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Ah, Ferumbras. I remember selling him torches for his first adventures as if it was yesterday.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("That's one of the few things even I can't aquire for you.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Perhaps one day I will settle in thais again. I love the city's potential.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I have seen most of it. And I like it. <chuckles>");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I was there some time ago. I exchanged ideas with some important people there and even could sell them something that furthered their cause.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I would love to have the time to chat and exchange gossip, but sadly business always comes first, you know?");
      continue;
    }
    if(this.matches(input, "tax")) {
      this.say("Taxes are a necessary evil, people say. I like that.");
      continue;
    }
    if(this.matches(input, "privilege")) {
      this.say("Privileges have to be paid for. The one way ... or the other.");
      continue;
    }
    if(this.matches(input, "gambling")) {
      this.say("I just love bets and gambling. It inspires people doing such interesting things.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please give me another minute, ${player.getName()}. I am talking already, but will be avaliable for you very soon.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
