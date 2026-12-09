import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hoggle's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("Welcome to my humble home!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * The fisherman who remembers the old magician's habit of naming his creatures backwards, which
   * is the only way anyone works out what Dago called his spider
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "pet", "names") || this.matches(input, "pet", "name") || this.matches(input, "pet")) {
      this.say("Once there was a magician who named all his creatures like their species read backward.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Hoggle. I live in this house.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am just a poor fisherman.");
      continue;
    }
    if(this.matches(input, "fish")) {
      this.say("I think they can talk, but they are wise enough to be silent. Once I saw a mermaid.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("No, this is not the time to go fishing.");
      continue;
    }
    if(this.matches(input, "mountain")) {
      this.say("Yes, there is a mountain to the north, but it's of no interest. There isn't any fish on it.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("If you are hungry you can go downstairs, perhaps you will find some fish. You can also take some shoes if you want.");
      continue;
    }
    if(this.matches(input, "map")) {
      this.say("If you go north-west you will find Lubo and his adventurer shop. I think he sells maps.");
      continue;
    }
    if(this.matches(input, "fisherman")) {
      this.say("It's a very hard job, cause without a boat I have to swim and fish at the same time!");
      continue;
    }
    if(this.matches(input, "boat")) {
      this.say("My boat sunk. I thought it would be more aerodynamic with holes in it.");
      continue;
    }
    if(this.matches(input, "mermaid")) {
      this.say("I saw one! She had the body of a fish, and also the head of a fish. Amazing!");
      continue;
    }
    if(this.matches(input, "stupid")) {
      this.say("My mom always said, stupid is who stupid does.");
      continue;
    }
    if(this.matches(input, "secret")) {
      this.say("Can you keep a secret? I think fish can't breath on land!");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I know this city. Sometimes I sell fish to Frodo.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He buys my fish.");
      continue;
    }
    if(this.matches(input, "finger")) {
      this.say("No, fish don't have fingers.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("There are stories about a city behind the mountain, but why should I go there? There is enough fish here.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Can't you see I'm talking to someone?");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
