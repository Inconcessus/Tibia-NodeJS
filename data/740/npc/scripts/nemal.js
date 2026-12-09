import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const ITEM_ID = Object.freeze({ SILVER_KEY: 2088 });
const NEMAL_KEY_ACTION_ID = 4037;

// What the potion of regained vision is brewed from, one of each
const INGREDIENTS = Object.freeze([ 2690, 2692, 2693, 2744, 2679 ]);

const COOKING_TIME = "31";
const MAGIC_WORDS = "nalus murtu";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Nemal, the blind wanderer of the Jakundaf Desert
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say("Hello. How are you? Maybe you can help me: Do my shoes have the same colour?");
}

NPCScript.prototype.onBusy = function(player) {
  this.say("Is there someone else? Step closer!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Farewell!");
}

NPCScript.prototype.onAbandon = function(player) {
  this.say("Where are you? Are you gone?");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

NPCScript.prototype.takeIngredients = function(player) {

  /*
   * NPCScript.takeIngredients
   * Takes one of every ingredient, and puts back whatever was taken if one is missing
   */

  let taken = new Array();

  for(let id of INGREDIENTS) {

    if(gameServer.world.exchangeSystem.takeItems(player, id, 1)) {
      taken.push(id);
      continue;
    }

    for(let id of taken) {
      gameServer.world.exchangeSystem.giveItems(player, id, 1);
    }

    return false;

  }

  return true;

}

NPCScript.prototype.giveKey = function(player) {

  /*
   * NPCScript.giveKey
   * Hands over the key he cannot place himself
   */

  let key = gameServer.database.createThing(ITEM_ID.SILVER_KEY);

  if(key === null) {
    return false;
  }

  key.setActionId(NEMAL_KEY_ACTION_ID);

  if(!gameServer.world.questSystem.addQuestReward(player, key)) {
    key.cleanup();
    return false;
  }

  return true;

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Waits for someone who has heard of the potion that would restore his sight
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "potion", "regain", "vision") || this.matches(input, "potion")) {
      this.say("I heard of a potion of regained vision ... but I can't remember how to make it! Maybe you can help me. Do you know something about it?");
      return this.potionState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Nemal.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I have no job. I'm a wanderer.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Yes, I used to live there a while ago. Nice town.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Aaaahh, Carlin, yes. I know this town. Strange graveyard there, isn't it?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King...king...yes, there is one. I still can remember the time when we had an other king. What was his name again?");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I always have weapons with me. You never know what's behind the next corner.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Hmm.. help? How can I help you?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I had a watch. It was nice, but I can't see the hands anymore.");
      continue;
    }
    if(this.matches(input, "sword")) {
      this.say("I have a sword. It's very sharp. But I don't give it away, you never know.");
      continue;
    }
    if(this.matches(input, "desert")) {
      this.say("Desert? Where is one?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I heard the name, but I don't trust rumours.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("Better know how to fight!");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("Hmmm.. I wouldn't ever join a guild, but i know of the existance of some.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I don't believe in gods, but a lot of people do. I never saw a god, why should I trust in someone I never met?");
      continue;
    }
    if(this.matches(input, "way")) {
      this.say("There are many ways. I don't know all of them.");
      continue;
    }
    if(this.matches(input, "door")) {
      this.say("Closed doors need keys. What a pity keys are not lying around like rubbish!");
      continue;
    }
    if(this.matches(input, "library")) {
      this.say("I can't read or write. What use would I have of a library?");
      continue;
    }
    if(this.matches(input, "secret")) {
      this.say("Secrets should remain secret. No need of making them public.");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("You can find some treasures here - some are bigger, some are smaller, some are of true value, some are of materialistic value.");
      continue;
    }
    if(this.matches(input, "book")) {
      this.say("I can't read. I've never learned it.");
      continue;
    }
    if(this.matches(input, "gharonk")) {
      this.say("My father knew this language.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I don't sell things. If you really need something, better walk straight to one of the towns or ask another adventurer.");
      continue;
    }
    if(this.matches(input, "blind")) {
      this.say("Yes, I seem to be blind. But I am not sure - maybe the dungeons are too dark!");
      continue;
    }

  }

}

NPCScript.prototype.potionState = function*(context) {

  /*
   * NPCScript.potionState
   * Asks whether his helper brought what the potion needs
   */

  if((yield) !== "yes") {
    this.say("Oh. Maybe someone else could do it, then.");
    return this.baseState;
  }

  this.say("So, did you bring the ingredients with you, stranger?");

  return this.ingredientState;

}

NPCScript.prototype.ingredientState = function*(context) {

  /*
   * NPCScript.ingredientState
   * Takes the ingredients off whoever really carries all five
   */

  if((yield) !== "yes") {
    this.say("Maybe you can find them!");
    return this.baseState;
  }

  if(!this.takeIngredients(context.player)) {
    this.say("It doesn't seem to me as if you have the correct ingredients with you, stranger!");
    return this.baseState;
  }

  this.say("You seem to have them with you. Can you tell me, how many minutes I have to cook them?");

  return this.cookingState;

}

NPCScript.prototype.cookingState = function*(context) {

  /*
   * NPCScript.cookingState
   * Asks for the cooking time, and then for the words that finish the brew
   */

  if((yield) !== COOKING_TIME) {
    this.say("Oh no, I don't think this is right.");
    return this.baseState;
  }

  this.say("Ah. It seems to work. But what are the words I have to speak?");

  if((yield) !== MAGIC_WORDS) {
    this.say("Oh no, I don't think these are the right words.");
    return this.baseState;
  }

  if(this.giveKey(context.player)) {
    this.say("Thank you! NALUS MURTUUU! ... I can see again! To show you, how grateful I am, I'll give you a key. Be wise when using it. I can't tell you, where it matches, but ... take good care, it is useless without mental powers!");
  }

  return this.baseState;

}

export { NPCScript };
