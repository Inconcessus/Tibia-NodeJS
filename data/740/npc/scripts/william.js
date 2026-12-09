import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes William's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function() {
  this.say("Oh, hello! <hicks>");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Bye bye <hicks>.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "sell")) {
      this.say("Hey! Thats my drink, buy your own!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I forgot <hicks> what a job I have.");
      continue;
    }
    if(this.matches(input, "karl")) {
      this.say("A good guy with <hicks> good beer.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My Name? Uh... Wait! 'Bring down the trash, William you...' William, my name is William!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Its precisely <hicks> after <hicks>.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thanks I am <hicks> drunk <giggles>.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I need another drink, then I'll help you. Promise.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais")) {
      this.say("I whish I'd live in Thais, the city of alcohol.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("The sewers are our last refuge.");
      continue;
    }
    if(this.matches(input, "refuge")) {
      this.say("Yes, refuge from <hicks> womanhood.");
      continue;
    }
    if(this.matches(input, "todd")) {
      this.say("In Todd we trust! TODD! TODD! TODD!");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("<hicks> Not right now...");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("<hicks> Damn, I am starting to imagine things... again.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("<hicks> Damn, I am starting to imagine things... again.");
}

export { NPCScript };
