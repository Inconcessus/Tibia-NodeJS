import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes A Wrinkled Beholder's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`What is this? An optically challenged entity called ${player.getName()}. How fascinating!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Wait right there. I will eat you after writing down what I found out.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "blinky")) {
      this.say("How interesting you are that stupid. Let me apply this on you and see how long you last");
      gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONAREA);
      gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.YELLOW_RINGS);
      this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 25, 9000));
      continue;
    }
    if(this.matches(input, "469")) {
      this.say("The language of my kind. Superior to any other language and only to be spoken by entities with enough eyes to blink it.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the great librarian.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am 486486 and NOT 'Blinky' as some people called me ... before they died.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It's 1, not 'Tibia', silly.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("I heard that elves moved in upstairs.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("These fools and their superstitious life cult don't understand anything of importance.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Good tools to work with ... After their death, that is.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("Noisy pests.");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("Their mages are so close to the truth. Closer then they know and closer then it's good for them.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They will mourn the day they abandoned us.");
      continue;
    }
    if(this.matches(input, "death")) {
      this.say("Yes, yes, I will kill you soon enough, now let me continue my investigation on you.");
      continue;
    }
    if(this.matches(input, "numbers")) {
      this.say("Numbers are essential. They are the secret behind the scenes. If you are a master of mathematics you are a master over life and death.");
      continue;
    }
    if(this.matches(input, "library")) {
      this.say("It's a fine library, isn't it?");
      continue;
    }
    if(this.matches(input, "books")) {
      this.say("Our books are written in 469, of course you can't understand them.");
      continue;
    }
    if(this.matches(input, "cyclops")) {
      this.say("Uglyness incarnate. One eye! Imagine that! Horrible!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Only inferior species need weapons.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait. I will eat you later, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Strange entity. I will record this encounter.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Strange entity. I will record this encounter.");
}

export { NPCScript };
