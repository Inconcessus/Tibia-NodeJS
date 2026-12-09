import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

const ITEM_ID = Object.freeze({ COPPER_KEY: 2089 });
const CRYPT_KEY_ACTION_ID = 3142;
const TEST_PRICE = 1000;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Skjaar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  if(player.getVocation().isBaseVocation(VOCATION.DRUID)) {
    this.say("Hail, friend of nature! How may I help you?");
    return;
  }

  if(player.getVocation().isBaseVocation(VOCATION.KNIGHT)) {
    this.say("Another creature who believes thinks physical strength is more important than wisdom! Why are you disturbing me?");
    return;
  }

  if(player.getVocation().isBaseVocation(VOCATION.SORCERER)) {
    this.say("It's good to see somebody who has chosen the path of wisdom. What do you want?");
    return;
  }

  if(player.getVocation().isBaseVocation(VOCATION.PALADIN)) {
    this.say("Neither strong enough to be a knight nor wise enough to be a real mage. You like it easy, don't you? Why are you disturbing me?");
    return;
  }

  return null;

}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Farewell, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Skjaar the Mage, master of all spells.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Once I was the master of all mages, but now I only protect this crypt.");
      continue;
    }
    if(this.matches(input, "crypt")) {
      this.say("Here lies my master. Only his closest followers may enter.");
      continue;
    }
    if(this.matches(input, "master")) {
      this.say("If you are one of his followers, you need not ask about him, for you will know. And if you aren't, you are not worthy anyway!");
      continue;
    }
    if(this.matches(input, "key")) {
      this.say("I will give the key to the crypt only to the closest followers of my master. Would you like me to test you?");
      return this.testOfferState;
    }
    if(this.matches(input, "idiot") || this.matches(input, "fuck") || this.matches(input, "asshole")) {
      this.say("Take this for your words!");
      player.setHealth(1, this.npc);
      gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
      return null;
    }
    if(this.matches(input, "door")) {
      this.say("This door seals a crypt.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I'm not here to help anybody. I only protect my master's crypt.");
      continue;
    }
    if(this.matches(input, "mountain")) {
      this.say("Hundreds of years my master's castle stood on the top of this mountain. Now there is a volcano.");
      continue;
    }
    if(this.matches(input, "volcano")) {
      this.say("I can still feel the magical energy in the volcano.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle was destroyed when my master tried to summon a nameless creature. All that is left is this volcano.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("To those who have lived for a thousand years time holds no more terror.");
      continue;
    }

  }

}

NPCScript.prototype.testOfferState = function*() {

  let input = yield;

  if(input === "yes") {
    this.say("Before we start I must ask you for a small donation of 1000 gold coins. Are you willing to pay 1000 gold coins for the test?");
    return this.donationState;
  }

  if(input === "no") {
    this.say("Then leave, unworthy worm!");
  } else {
    this.say("You're not worthy if you cannot make up your mind. Leave!");
  }

  return null;

}

NPCScript.prototype.donationState = function*({ player }) {

  let input = yield;

  if(input === "yes") {
    if(!gameServer.world.exchangeSystem.takeGold(player, TEST_PRICE)) {
      this.say("You don't even have the money to make a donation? Then go!");
      return null;
    }

    this.say("All right then. Here comes the first question. What was the name of Dago's favourite pet?");
    return this.petState;
  }

  if(input === "no") {
    this.say("You're not worthy then. Now leave!");
  } else {
    this.say("You're not worthy if you cannot make up your mind. Leave!");
  }

  return null;

}

NPCScript.prototype.petState = function*() {

  if((yield) !== "redips") {
    this.say("You are wrong. Get lost!");
    return null;
  }

  this.say("Perhaps you knew him after all. Tell me - how many fingers did he have when he died?");
  return this.fingersState;

}

NPCScript.prototype.fingersState = function*() {

  let input = yield;

  if(this.matches(input, "7")) {
    this.say("Also true. But can you also tell me the colour of the deamons in which master specialized?");
    return this.demonsState;
  }

  if(this.matches(input, "seven")) {
    this.say("Also true. But can you also tell me the colour of the deamons in which my master specialized?");
    return this.demonsState;
  }

  this.say("You are wrong. Get lost!");
  return null;

}

NPCScript.prototype.demonsState = function*() {

  if((yield) !== "black") {
    this.say("You are wrong. Get lost!");
    return null;
  }

  this.say("It seems you are worthy after all. Do you want the key to the crypt?");
  return this.keyState;

}

NPCScript.prototype.keyState = function*({ player }) {

  if((yield) !== "yes") {
    this.say("It is always a wise decision to leave the dead alone.");
    return this.baseState;
  }

  let key = gameServer.database.createThing(ITEM_ID.COPPER_KEY);

  if(key === null) {
    return this.baseState;
  }

  key.setActionId(CRYPT_KEY_ACTION_ID);

  // Add it
  player.addThing(key);

  this.say("Here you are.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {

  if(player.getLevel() < 15) {
    this.say("I don't talk to little children!!");
    return;
  }

  this.say("Silence, unworthy creature!");

}

NPCScript.prototype.onIdle = function(player) {
  this.say(`Run away, unworthy ${player.getName()}!`);
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
