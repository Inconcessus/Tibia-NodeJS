import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { SEX } from "#player/sex.js";

const COPPER_KEY = 2089;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes H.L., the deserter who buys armory in the camp east of Thais
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Ok. Your money.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you don't have one.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Ok, then not.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.servesPlayer = function(player) {

  /*
   * NPCScript.servesPlayer
   * He trades with men only, and makes no secret of it
   */

  return player.getSex().getSex() !== SEX.FEMALE;

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Opens shop, or sends a woman away before the conversation starts
   */

  if(!this.servesPlayer(player)) {
    this.say("I don't serve brats. Sod off!");
    return null;
  }

  this.say(`Hmmm. I buy weapons, armor, and other stuff. What do you want, ${player.getName()}?`);

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Keeps the queue, with the same exception
   */

  if(!this.servesPlayer(player)) {
    this.say("I don't serve brats. Sod off!");
    return;
  }

  this.say(`HEY! Wait in the queue, ${player.getName()}.`);

}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getSex().isFemale() ? "Get lost, stinky dragon." : "Bye.");
}

NPCScript.prototype.onIdle = function() {
  this.say("Bye");
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * The little he is willing to say about the wild warriors he left
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "sell")) {
      this.say("I buy nearly everything. Just ask.");
      continue;
    }
    if(this.matches(input, "key")) {
      // He recognises the key to the new hideout when it is shown to him
      if(context.player.equipment.carriesItem(COPPER_KEY)) {
        this.say("Oh. that's a new key. Hmmm. Must be for the new hideout.");
        continue;
      }

      this.say("What key? Show me!");
      continue;
    }
    if(this.matches(input, "talk")) {
      this.say("I said, I do not want to talk about it");
      return this.talkState;
    }
    if(this.matches(input, "building")) {
      this.say("You mean our old building in the southwest?");
      return this.buildingState;
    }
    if(this.matches(input, "mechanics") || this.matches(input, "machines")) {
      this.say("Yes. Security doors driven by POWERFUL machines. But I have no idea how it works.");
      return this.machineState;
    }
    if(this.matches(input, "job")) {
      this.say("I buy all kinds of armory and weapons.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Won't tell you.");
      continue;
    }
    if(this.matches(input, "h", "l")) {
      this.say("That's me.");
      continue;
    }
    if(this.matches(input, "snake", "eye")) {
      this.say("Boss of the tavern. He's alright.");
      continue;
    }
    if(this.matches(input, "boss")) {
      this.say("Snake Eye isn't my boss.");
      continue;
    }
    if(this.matches(input, "tavern")) {
      this.say("Drink and eat there. What else do you do in a tavern!");
      continue;
    }
    if(this.matches(input, "brat") || this.matches(input, "women") || this.matches(input, "woman")) {
      this.say("Bah. Women are not good for fighting. I don't need them. And I don't like them.");
      continue;
    }
    if(this.matches(input, "god") || this.matches(input, "gods")) {
      this.say("Forget the gods");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Forget Durin. He's the worst anyway.");
      continue;
    }
    if(this.matches(input, "steve")) {
      this.say("Forget Steve.");
      continue;
    }
    if(this.matches(input, "guido")) {
      this.say("Forget Guido.");
      continue;
    }
    if(this.matches(input, "stephan")) {
      this.say("Forget Stephan.");
      continue;
    }
    if(this.matches(input, "cip")) {
      this.say("Forget about Cip.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia. At least there's one good place in Tibia. Here!");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Ha! Thais. I lived there. You know, I was in the royal army. But it's all wrong. I deserted.");
      continue;
    }
    if(this.matches(input, "royal", "army")) {
      this.say("Good fighter training. But for the wrong cause.");
      continue;
    }
    if(this.matches(input, "training")) {
      this.say("Yes. Good training.");
      continue;
    }
    if(this.matches(input, "cause")) {
      this.say("Don't want to talk about it.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("Dwarfs are good people. I like them.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("I like them.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("Elves. Hate them.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Might be a good place to live. But I'm afraid that the people are Thais friendly.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The king should be dead.");
      continue;
    }
    if(this.matches(input, "ruler")) {
      this.say("Tibia doesn't need a ruler.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("Hang him.");
      continue;
    }
    if(this.matches(input, "wild", "warrior")) {
      this.say("Yeah. I'm a wild warrior. Well, to be honest, I left them. They became too aggressive. Attacking everyone is not good.");
      continue;
    }
    if(this.matches(input, "camp")) {
      this.say("Most people in the camp are no wild warriors.");
      continue;
    }
    if(this.matches(input, "hid")) {
      this.say("Wild warriors have always something to hide.");
      continue;
    }
    if(this.matches(input, "hideout")) {
      this.say("I left the wild warriors, while we - well - they planned a new hideout.");
      continue;
    }
    if(this.matches(input, "new")) {
      this.say("It's somewhere in the woods, of course. I don't know where.");
      continue;
    }
    if(this.matches(input, "woods")) {
      this.say("The woods are good to hide.");
      continue;
    }
    if(this.matches(input, "traps")) {
      this.say("Be careful out there.");
      continue;
    }
    if(this.matches(input, "collapsed")) {
      this.say("Yes. That's why we - well - they planned a new hideout. But I think they left the vault in the old hideout.");
      continue;
    }
    if(this.matches(input, "vault")) {
      this.say("Good stuff in there, I think.");
      continue;
    }
    if(this.matches(input, "stuff")) {
      this.say("Ahm. I don't know what it is. Sorry.");
      continue;
    }

  }

}

NPCScript.prototype.talkState = function*(context) {

  /*
   * NPCScript.talkState
   * Ends the conversation with whoever keeps pushing
   */

  while(true) {

    if((yield) !== "talk") {
      continue;
    }

    this.say("Ok. Get lost!");

    return null;

  }

}

NPCScript.prototype.buildingState = function*(context) {

  /*
   * NPCScript.buildingState
   * Tells what is left of the old hideout
   */

  switch(yield) {
    case "yes":
      this.say("That's the old hideout. It's interesting down there. Lots of security mechanics and traps. But it collapsed partly.");
      break;
    case "no":
      this.say("Sorry.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.machineState = function*(context) {

  /*
   * NPCScript.machineState
   * Guesses at what it would take to get the doors open again
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "broken") || this.matches(input, "damaged") || this.matches(input, "repair")) {
      this.say("Hmmm. Let me think. I think, you need something big. And steel reinforced. A barrel, maybe.");
      return this.baseState;
    }

  }

}

export { NPCScript };
