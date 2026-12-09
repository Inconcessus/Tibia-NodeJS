import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";

const ITEM_ID = Object.freeze({ SILVER_KEY: 2088, RED_APPLE: 2674 });
const ROOM_KEY_ACTION_ID = 3666;
const KEY_PRICE = 7;

// Whichever way round the two pairs go, the bridge is crossed in the same four moves
const RIDDLE_ANSWERS = Object.freeze([
  "dp-d-ks-p-dp", "dp-d-sk-p-dp", "pd-d-ks-p-pd", "pd-d-sk-p-pd",
  "dp-p-ks-d-dp", "dp-p-sk-d-dp", "pd-p-ks-d-pd", "pd-p-sk-d-pd"
]);

// Anything he can be asked the secret of mathemagics by
const MATHEMAGICS_WORDS = Object.freeze([ "number", "math", "1+1", "1 + 1", "1 plus 1", "one plus one" ]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes A Prisoner, the mad mage the minotaurs keep locked up
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// He pays for a blank rune out of money he believes he can conjure back
NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Ok. Take my money. I can summon new money anytime - hehehe.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "You do not have one.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmmmmm.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeOffer = function(player, item) {
  return "You want to sell me blank runes! I will give you 50000 gold for each rune! Interested?";
}

NPCScript.prototype.onFocus = function() {
  this.say("Huh? What? I can see! Wow! A non-mino. Did they capture you as well?");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Next time we should talk about my surreal numbers.");
}

NPCScript.prototype.giveRoomKey = function(player) {

  /*
   * NPCScript.giveRoomKey
   * Hands over the key to the room he lived in before the minotaurs caught him
   */

  let key = gameServer.database.createThing(ITEM_ID.SILVER_KEY);

  if(key === null) {
    return false;
  }

  key.setActionId(ROOM_KEY_ACTION_ID);

  if(!gameServer.world.questSystem.addQuestReward(player, key)) {
    key.cleanup();
    return false;
  }

  return true;

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * An apple, the bridge riddle he is proud of, and the mathemagics he lost his mind over
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("Job? JOB? Hey man - I am in prison! But you know - once upon a time - I was a powerful mage! A mage ... come to think of it .., what is that - a mage?");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is - uhm - hang on? I knew it yesterday, didn't I? Doesn't matter!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Better save time than comitting a crime. I am a poet and I know it!");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("I am the mightiest sorcerer from here to there! Yeah!");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("Power. Hmmm. Once while we were crossing the mountains together a man named Aureus said to me that parcels are equal to power. Any idea what that meant?");
      continue;
    }
    if(this.matches(input, "books")) {
      this.say("I have many books in my home. But only powerful people can read them. I bet you will only see three dots after the headline! Hehehe! Hahaha! Excellent!");
      continue;
    }
    if(this.matches(input, "mad", "mage")) {
      this.say("Hey! That's me! You got it! Thanks mate - now I remember my name!");
      continue;
    }
    if(this.matches(input, "riddle")) {
      this.say("Great riddle, isn´t it? If you can tell me the correct answer, I will give you something. Hehehe!");
      continue;
    }
    if(this.matches(input, "something")) {
      this.say("No! I won´t tell you. Shame coz it would be useful for you - hehehe.");
      continue;
    }
    if(this.matches(input, "escape")) {
      this.say("How could I escape? They only give me rotten food here. I can´t regain my powers because I have no mana!");
      continue;
    }
    if(this.matches(input, "key")) {
      this.say("Sure I have the key! Hehehe! Perhaps I will give it to you. IF you can solve my riddle.");
      continue;
    }
    if(this.matches(input, "mino")) {
      this.say("They are trying to capture me! Or hang on! Haven't they already captured me? Hmmm - I will have to think about this.");
      continue;
    }
    if(this.matches(input, "markwin")) {
      this.say("He is the worst of them all! He is the king of the minos! May he burn in hell!");
      continue;
    }
    if(this.matches(input, "labyrinth") || this.matches(input, "way")) {
      this.say("It´s easy to find your way through it! Just follow the pools of mud. Hehe - useful hint, isn´t it?");
      continue;
    }
    if(this.matches(input, "palkar")) {
      this.say("He is the leader of the outcasts. I hope he will never conquer the city of Mintwallin. That would be the end of me!");
      continue;
    }
    if(this.matches(input, "karl")) {
      this.say("Tataah!");
      continue;
    }
    if(this.matches(input, "demon")) {
      this.say("The only monster I cannot conjure. But soon I will be powerful enough!");
      continue;
    }
    if(this.matches(input, "monster") || this.matches(input, "conjure") || this.matches(input, "home")) {
      this.say("Yeah! There are many monsters guarding my home. Only the bravest hero will be able to slay them!");
      continue;
    }

    if(RIDDLE_ANSWERS.includes(input)) {
      this.say("Hurray! For that I will give you my key for - hmm - let´s say ... some apples. Interested?");
      return this.applesState;
    }

    if(MATHEMAGICS_WORDS.includes(input)) {

      if(KAZORDOON_PARADOX.knowsMathemagics(player)) {
        this.say("You already know the secrets of mathemagics! Now go and use them to learn.");
        continue;
      }

      this.say("My surreal numbers are based on astonishing facts. Are you interested in learning the secret of mathemagics?");
      return this.mathemagicsState;

    }

    if(this.matches(input, "apple")) {
      this.say("Apples! Real apples! Man I love them! Can I have one? Oh please say yes!");
      return this.beggingState;
    }

  }

}

NPCScript.prototype.beggingState = function*({ player }) {

  /*
   * NPCScript.beggingState
   * He asks for one apple, and takes the disappointment badly either way
   */

  if((yield) !== "yes") {
    this.say("Ooooooooooo.<sniff>");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.RED_APPLE, 1)) {
    this.say("Do you want to trick me? You don´t have one lousy apple!");
    return this.baseState;
  }

  this.say("Mnjam. Excellent! Thanks, man!");

  return this.baseState;

}

NPCScript.prototype.applesState = function*({ player }) {

  /*
   * NPCScript.applesState
   * The price of the key: seven apples, paid before he will even discuss handing it over
   */

  if((yield) !== "yes") {
    this.say("Then go away!");
    return null;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.RED_APPLE, KEY_PRICE)) {
    this.say("Get some more apples first!");
    return this.baseState;
  }

  this.say("Mnjam - excellent apples. Now - about that key. You are sure want it?");

  return this.certaintyState;

}

NPCScript.prototype.certaintyState = function*({ player }) {

  /*
   * NPCScript.certaintyState
   * He asks three times whether the key is really wanted, and throws out whoever wavers once
   */

  for(let question of [ "Really, really?", "Really, really, really, really?" ]) {

    if((yield) !== "yes") {
      this.say("Then go away!");
      return null;
    }

    this.say(question);

  }

  if((yield) !== "yes") {
    this.say("Then go away!");
    return null;
  }

  if(this.giveRoomKey(player)) {
    this.say("Then take it and get happy - or die, hehe.");
  }

  return this.baseState;

}

NPCScript.prototype.mathemagicsState = function*() {

  /*
   * NPCScript.mathemagicsState
   * Nobody is taught anything before they have said what their favourite colour is
   */

  if((yield) !== "yes") {
    return this.baseState;
  }

  this.say("But first tell me your favourite colour please!");

  return this.colourState;

}

NPCScript.prototype.colourState = function*({ player }) {

  /*
   * NPCScript.colourState
   * The colour has to be the one the Riddler was already told: he knows a fool from a liar
   */

  let input = yield;

  if(KAZORDOON_PARADOX.getColour(player) !== input) {
    this.say("I think you are not in touch with yourself, come back if you have tuned in on your own feelings.");
    return this.baseState;
  }

  this.say("Very interesting. So are you ready to proceed in you lesson in mathemagics?");

  return this.lessonState;

}

NPCScript.prototype.lessonState = function*({ player }) {

  /*
   * NPCScript.lessonState
   * The secret itself, which is a different one for every fool he teaches
   */

  if((yield) !== "yes") {
    return this.baseState;
  }

  this.say(`So know that everthing is based on the simple fact that 1 + 1 = ${KAZORDOON_PARADOX.teach(player)}!`);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Not much space right here. Hehe. I haven´t had a visitor for some time and right now there are two! Hehehe! Great!");
}

NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * He lets go of whoever he already taught, and calls after everybody else
   */

  if(KAZORDOON_PARADOX.knowsMathemagics(player)) {
    this.say("Good bye! Don't forget about the secrets of mathemagics.");
    return;
  }

  this.say("Wait! Don't leave! I want to tell you about my surreal numbers.");

}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

export { NPCScript };
