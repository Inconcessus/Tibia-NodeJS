import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const ITEM_ID = Object.freeze({ ROLL: 2690, SILVER_KEY: 2088 });
const LIBRARY_KEY_ACTION_ID = 4022;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Hagor, the old hunter of the Jakundaf Desert
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings, adventurer ${player.getName()}. What leads you to me?`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`One moment please, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.tradeRollForKey = function(player) {

  /*
   * NPCScript.tradeRollForKey
   * Makes the same deal he once made with Morrin: a fresh roll for the key to the library
   */

  let key = gameServer.database.createThing(ITEM_ID.SILVER_KEY);

  if(key === null) {
    return false;
  }

  key.setActionId(LIBRARY_KEY_ACTION_ID);

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.ROLL, 1)) {
    key.cleanup();
    this.say("Hey, you do not have one!");
    return false;
  }

  if(!gameServer.world.questSystem.addQuestReward(player, key)) {
    key.cleanup();
    return false;
  }

  return true;

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Remembers the deal he made with Morrin when the name comes up
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "morrin")) {
      this.say("Ah, I remember that man. We made a deal, guess about what.");
      return this.dealState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Hagor, the old hunter.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I travel through the lands of Tibia and now Jakundaf Desert since years.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The gods made this world full of fascinating secrets and I will search them till my end.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais... It's a big city in Middle-Tibia. Lots of people live there.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Is this the city to the north? I heard rumours about it.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Tibianus is our king. To be honest, I didn't hear much of him till now.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Weapons? Do you have some? You better know how to use them!");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I'd really like to help you. Could you specify your request?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time has no meaning to me.");
      continue;
    }
    if(this.matches(input, "sword")) {
      this.say("Do you mean any sword in particular? Or just any sword?");
      continue;
    }
    if(this.matches(input, "desert")) {
      this.say("Yes, it's big, isn't it?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I heared rumours that there is a sword called so. I don't know if it exists.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("Fighting is an art. Know it and you will be strong, ignore it and you will die soon!");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("There are many different guilds in Tibia. They come and go, come and go...");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("There are a lot of gods we believe in. Maybe you should check out different books to find out something about them.");
      continue;
    }
    if(this.matches(input, "way")) {
      this.say("Which way are you looking for in particular?");
      continue;
    }
    if(this.matches(input, "door")) {
      this.say("Which door are you talking about? If it is locked, maybe you should try to find a key for it!");
      continue;
    }
    if(this.matches(input, "secret")) {
      this.say("There are many secrets. But I fear, I can't tell you much about them. They are also secret to me...");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("Someone told me - I can't remember who it was - that there was a treasure hidden nearby.");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("Yes, I really can recommend reading books. It might help you find what you are looking for!");
      continue;
    }
    if(this.matches(input, "gharonk")) {
      this.say("Gharonk is a very old language, only spoken by a few people. It's not a very complex language, but that does not mean that it is easy to understand!");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("Go ahead. I don't sell or buy anything!");
      continue;
    }
    if(this.matches(input, "exit")) {
      this.say("Yes, there is an exit for these dungeons. Just find the teleporter.");
      continue;
    }
    if(this.matches(input, "library")) {
      this.say("There is a library in here, right. I assume you are talking about this library. It's locked, as far as I know. But somewhere there has to be a key... maybe the librarian knows more?");
      continue;
    }
    if(this.matches(input, "roll")) {
      this.say("Oh, yes, I love them!");
      continue;
    }

  }

}

NPCScript.prototype.dealState = function*(context) {

  /*
   * NPCScript.dealState
   * Names the deal only to whoever guesses that it was about the key
   */

  while(true) {

    if((yield) !== "key") {
      continue;
    }

    this.say("Right! We can make the same deal if you give a fresh delicious roll. Do you have any?");

    return this.rollState;

  }

}

NPCScript.prototype.rollState = function*(context) {

  /*
   * NPCScript.rollState
   * Takes the roll and hands over the key
   */

  if((yield) !== "yes") {
    this.say("Maybe next time.");
    return this.baseState;
  }

  if(this.tradeRollForKey(context.player)) {
    this.say("Oh, fine! Here you are.");
  }

  return this.baseState;

}

export { NPCScript };
