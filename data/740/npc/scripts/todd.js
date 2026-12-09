import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Todd's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("Uhm oh hello... not so loud please... my head...");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Yes, goodbye, just leave me alone.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("Oh, this headache, one of the beers frodo served me must have been foul.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am... a traveller.");
      continue;
    }
    if(this.matches(input, "karl")) {
      this.say("Uhm, never heared about him... and you can't proof otherwise.");
      continue;
    }
    if(this.matches(input, "smuggler")) {
      this.say("I am a honest person and don't like to be insulted!");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I never was there. Now leave me alone.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My Name? I am To... ahm... hum... My name is Hugo.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("Yes, thats my name of course.");
      continue;
    }
    if(this.matches(input, "resistance")) {
      this.say("Resistance is futile... uhm... I wonder where I picked that saying up. Oh my head...");
      continue;
    }
    if(this.matches(input, "head")) {
      this.say("Uhhh Ohhhh one of the beers yesterday must have been bad.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I love that city.");
      continue;
    }
    if(this.matches(input, "william")) {
      this.say("Thats a common name, perhaps I met a William, not sure about that.");
      continue;
    }
    if(this.matches(input, "money")) {
      this.say("I don't know anything about money, missing or not.");
      continue;
    }
    if(this.matches(input, "todd")) {
      this.say("Uh .. I... I met a Todd on the road. He told me he was traveling to Venore, look there for your Todd.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Please wait... in silence if possible <uuuhh>.");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Silence at last.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Silence at last.");
}

export { NPCScript };
