import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";
import { Position } from "#core/position.js";

const BANISH_DESTINATION = new Position(32725, 31589, 3);
const TREASURE_DESTINATION = new Position(32478, 31905, 14);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Riddler's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`${player.getName()}! HEHEHEHE! Another fool! Excellent!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("HEHEHE! I knew you don't have the stomach.");
}

NPCScript.prototype.fail = function(player, response = "WRONG!") {

  /*
   * NPCScript.fail
   * Callback fired when the Riddler's quiz is failed
   */

  this.say(response);
  KAZORDOON_PARADOX.resetTest(player);
  gameServer.world.creatureHandler.teleportCreature(player, BANISH_DESTINATION)

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The base state when interacting with the Riddler 
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am known as the riddler. That is all you need to know.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the guardian of the paradox tower.");
      continue;
    }
    if(this.matches(input, "master")) {
      this.say("His name is none of your business.");
      continue;
    }
    if(this.matches(input, "test") || this.matches(input, "sigil")) {
      this.say("Death awaits those who fail the test of the three seals! Do you really want me to test you?");
      return this.testState;
    }
    if(this.matches(input, "time")) {
      this.say("It is the age of the talon.");
      continue;
    }
    if(this.matches(input, "tower") || this.matches(input, "paradox")) {
      this.say("This tower, of course, silly one. It holds my master's treasure.");
      continue;
    }
    if(this.matches(input, "guard") || this.matches(input, "treasure")) {
      this.say("I am guarding the treasures of the tower. Only those who pass the test of the three sigils may pass.");
      continue;
    }
    if(this.matches(input, "key") || this.matches(input, "door")) {
      this.say("The key of this tower! You will never find it! A malicious plant spirit is guarding it!");
      continue;
    }

  }

}

NPCScript.prototype.testState = function*({ player }) {

  while(true) {
    let input = yield;

    if(input === "no") {
      this.say("HEHEHE! I knew you wouldn't have the stomach.");
      return null;
    }

    if(input !== "yes") {
      continue;
    }

    if(KAZORDOON_PARADOX.isTestStarted(player)) {
      this.say("So you think you're smart! But well ... So be it! Let's start out with the Seal of Knowledge and the first question: What do I have in my pocket?");
      return this.pocketState;
    }

    this.say("FOOL! Now you're doomed! But well ... So be it! Let's start out with the Seal of Knowledge and the first question: What name did the necromant king choose for himself?");
    KAZORDOON_PARADOX.startTest(player);
    return this.knowledgeState;
  }

}

NPCScript.prototype.pocketState = function*({ player }) {

  yield;
  this.fail(player);
  return null;

}

NPCScript.prototype.knowledgeState = function*({ player }) {

  if((yield) !== "goshnar") {
    this.fail(player);
    return null;
  }

  this.say("HOHO! You have learned your lesson well. Question number two then: Who or what is the feared Hugo?");

  let hugo = yield;

  if(hugo !== "demonbunny" && hugo !== "demonrabbit") {
    this.fail(player);
    return null;
  }

  if(!KAZORDOON_PARADOX.knowsHugoAnswer(player)) {
    this.say("Hmmm, so you think cheating will get you through that test? Then your final question of the first seal is: What is the meaning of life?");
    yield;
    this.fail(player, "WRONG! Next time get your own answers. To hell with thee, cheater!");
    return null;
  }

  this.say("HOHO! Right again. All right. The final question of the first seal: Who was the first warrior to follow the path of the Mooh'Tah?");

  if((yield) !== "tha'kull") {
    this.fail(player);
    return null;
  }

  this.say("HOHO! Lucky you. You have passed the first seal! So ... would you like to continue with the Seal of the Mind?");

  if((yield) !== "yes") {
    this.say("HEHEHE! I knew you don't have the stomach.");
    KAZORDOON_PARADOX.resetTest(player);
    return null;
  }

  return this.mindState;

}

NPCScript.prototype.mindState = function*({ player }) {

  this.say("As you wish, foolish one! Here is my first question: Its lighter then a feather but no living creature can hold it for ten minutes?");

  if((yield) !== "breath") {
    this.fail(player);
    return null;
  }

  this.say("That was an easy one. Let's try the second: If you name it, you break it.");

  if((yield) !== "silence") {
    this.fail(player);
    return null;
  }

  this.say("Hm. I bet you think you're smart. All right. How about this: What does everybody want to become but nobody to be?");

  if((yield) !== "old") {
    this.fail(player);
    return null;
  }

  this.say("ARGH! You did it again! Well all right. Do you wish to break the Seal of Madness?");

  if((yield) !== "yes") {
    this.say("HEHEHE! I knew you don't have the stomach.");
    KAZORDOON_PARADOX.resetTest(player);
    return null;
  }

  return this.madnessState;

}

NPCScript.prototype.madnessState = function*({ player }) {

  this.say("GOOD! So I will get you at last. Answer this: What is your favourite colour?");

  let colour = yield;

  if(!KAZORDOON_PARADOX.setColour(player, colour)) {
    this.fail(player);
    return null;
  }

  this.say("UHM UH OH ... How could you guess that? Are you mad??? All right. Question number two: What is the opposite?");

  let opposite = yield;

  if(opposite !== "nothing" && opposite !== "none") {
    this.fail(player, "SORRY I AM NOT ALLOWD TO HELP HEHEHE!");
    return null;
  }

  this.say("NO! NO! NO! That can't be true. You're not only mad, you are a complete idiot! Ah well. Here is the last question: What is 1 plus 1?");

  if((yield) !== String(KAZORDOON_PARADOX.getNumber(player))) {
    this.fail(player);
    return null;
  }

  this.say("DAMN YOUUUUUUUUUUUUUUUUUUUUUU!");
  KAZORDOON_PARADOX.resetTest(player);
  gameServer.world.creatureHandler.teleportCreature(player, TREASURE_DESTINATION);

  return null;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}, you'll die next!`);
}

NPCScript.prototype.onIdle = function() {
  this.say("COWARD! CHICKEN! HEHEHEHE!");
}

NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
