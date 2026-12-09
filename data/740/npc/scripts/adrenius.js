import CONST from "#const/constants.json" with { "type": "json" };

import { Condition } from "#combat/condition.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const ITEM_ID = Object.freeze({ SILVER_KEY: 2088 });
const ADRENIUS_KEY_ACTION_ID = 4023;
const DONATION = 500;

// The five adventurers of Netlios' book. Every answer names the man, his age, what became of him and
// how long he travelled, and Adrenius wants all four in one breath
const ADVENTURERS = Object.freeze([
  { "answer": [ "anaso", "41", "mother-bear", "117" ],
    "accept": "Hmmm, maybe. What can you tell me about the second 'adventurer'?",
    "reject": "No, sorry, that doesn't sound correct to me. Maybe you should reconsider your words one more time..." },
  { "answer": [ "elaeus", "39", "dragon", "100" ],
    "accept": "Yes, that might be true. What did you find out about the third man?",
    "reject": "No, no, no! Think about it, that simply can't be true!" },
  { "answer": [ "gadinius", "42", "fire", "83" ],
    "accept": "Correct again! Hmmmm... I doubt you know anything about the fourth person!",
    "reject": "Hmmmm... well, no. That is not true, it does not fit to the data provided by the books." },
  { "answer": [ "heso", "40", "troll", "66" ],
    "accept": "Yes! Really, how did you figure that out? I bet, you don't know anything about the last adventurer!",
    "reject": "No, sorry. Incorrect..." },
  { "answer": [ "hestus", "38", "poison", "134" ],
    "accept": "That's right! Why didn't I see it? It's obvious, Netlios was right, and his stories are great! Wait, I'll give you something!",
    "reject": "Well, and again it was shown: I am right and Netlios is wrong!" }
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Adrenius, the priest of Fafnar who doubts every word Netlios wrote
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, ${player.getName()}! What can I do for you?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say("Can't you see, I am talking to someone else!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.onAbandon = function(player) {
  this.say("Leave me, I am used to it anyways...");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

NPCScript.prototype.burn = function(player) {

  /*
   * NPCScript.burn
   * Calls the fire of Fafnar down on whoever tried to cheat him out of his donation
   */

  gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 50, 9000));

}

NPCScript.prototype.giveKey = function(player) {

  /*
   * NPCScript.giveKey
   * Rewards the reader who proved Netlios right
   */

  let key = gameServer.database.createThing(ITEM_ID.SILVER_KEY);

  if(key === null) {
    return false;
  }

  key.setActionId(ADRENIUS_KEY_ACTION_ID);

  if(!gameServer.world.questSystem.addQuestReward(player, key)) {
    key.cleanup();
    return false;
  }

  return true;

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Waits for the book of Netlios to come up
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "netlios")) {
      this.say("This fool! His book is nothing but a hoax! At least I believe that. Or did you find an answer for my questions?");
      return this.answerState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Adrenius.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a priest of Fafnar.");
      continue;
    }
    if(this.matches(input, "fafnar")) {
      this.say("Fafnar is the stronger one of the two suns above our world.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Yyyyess. Yes, it's the capital city of Tibia I think.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin? Don't you mean Thais?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Who needs a king? I don't.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Who needs weapons? I never had and i never will have weapons - what for?");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Help? Help? Nothing more? Don't we all demand some help?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time? What is time? A word? A thing? An object?");
      continue;
    }
    if(this.matches(input, "sword")) {
      this.say("Swords? Don't you have something else to do?");
      continue;
    }
    if(this.matches(input, "desert")) {
      this.say("Sand, sand and again sand. Sand all over. Yes, I'd say: it's truly a desert!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("What's that? You start annoying me.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("Leave me alone. I don't want to fight.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("Fafnar is the greatest among the gods.");
      continue;
    }
    if(this.matches(input, "way")) {
      this.say("Way? Which way? I forgot where most ways go to... excuse me.");
      continue;
    }
    if(this.matches(input, "door")) {
      this.say("Who needs doors? Free your mind!");
      continue;
    }
    if(this.matches(input, "secret")) {
      this.say("Secrets ... What do you mean?");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("Treasures? What is a treasure for you?");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("Read books, it increases your intelligence and, furthermore, it's a great source of inspiration!");
      continue;
    }
    if(this.matches(input, "gharonk")) {
      this.say("Hmmmm... I don't know much about it.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I can offer you religion and mysticism.");
      continue;
    }
    if(this.matches(input, "library")) {
      this.say("I heard of the library, but I never was very interested in it.");
      continue;
    }

  }

}

NPCScript.prototype.answerState = function*(context) {

  /*
   * NPCScript.answerState
   * Asks for a donation before he listens to any answer at all
   */

  switch(yield) {
    case "yes":
      this.say(`By the way, I would like a donation for my temple. Are ${DONATION} gold ok?`);
      return this.donationState;
    case "no":
      this.say("Oh. So once again I am proved right.");
      return this.baseState;
  }

  this.say("You can't even say 'yes' or 'no'. You are not worth talking to me!");

  return null;

}

NPCScript.prototype.donationState = function*(context) {

  /*
   * NPCScript.donationState
   * Takes the donation, and punishes whoever promises one they cannot pay
   */

  if((yield) !== "yes") {
    this.say("Then I don't want to talk to you.");
    return null;
  }

  if(!gameServer.world.exchangeSystem.takeGold(context.player, DONATION)) {
    this.say("You want to fool me? May Fafnar burn your soul!");
    this.burn(context.player);
    return null;
  }

  this.say("Thank you very much. Now, name me the first person in alphabetical order, his age, his fate, and how long he was on his journeys!");

  context.adventurer = 0;

  return this.riddleState;

}

NPCScript.prototype.riddleState = function*(context) {

  /*
   * NPCScript.riddleState
   * Walks the five adventurers, one answer at a time
   */

  while(true) {

    let input = yield;
    let adventurer = ADVENTURERS[context.adventurer];

    // Every part of the answer must be in the sentence, in whatever order it was said
    if(!adventurer.answer.every(part => input.includes(part))) {
      this.say(adventurer.reject);
      continue;
    }

    this.say(adventurer.accept);

    context.adventurer = context.adventurer + 1;

    if(context.adventurer === ADVENTURERS.length) {
      this.giveKey(context.player);
      return this.baseState;
    }

  }

}

export { NPCScript };
