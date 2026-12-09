import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION, MISSION, SIMPLE_STAGE } from "#data/player-storage/quests/djinn-war.js";

const ITEM_ID = Object.freeze({ SMALL_SAPPHIRE: 2146, COOKBOOK: 2347 });

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bo'Ques's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Marid
   */

  if(!DJINN_WAR.serves(player, FACTION.MARID)) {
    return null;
  }

  this.say(`Hey! A human! What are you doing in my kitchen, ${player.getName()}?`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Sees the player off, sure they will come back for more
   */

  this.say("Goodbye. I am sure you will come back for more. They all do.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The Marid cook, whose request for a dwarven cookbook opens the Marid missions
   */

  while(true) {
    let input = yield;
    let stage = DJINN_WAR.getMission(player, MISSION.MARID_COOKBOOK);

    if(this.matches(input, "name")) {
      this.say("My name is Bo'ques. Perhaps you know my name from a restaurant guide.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.sayAll([
        "I'm preparing the food for all djinn in Ashta'daramai. ...",
        "Therefore I'm what is commonly called a cook, although I do not like that word too much. It is vulgar. I prefer to call myself 'chef'."
      ]);
      continue;
    }
    if(this.matches(input, "recipe") || this.matches(input, "mission")) {
      if(stage === SIMPLE_STAGE.NOT_STARTED) {
        this.sayAll([
          "My collection of recipes is almost complete. There are only but a few that are missing. ...",
          "Hmmm... now that we talk about it. There is something you could help me with. Are you interested?"
        ]);
        return this.recipeState;
      }
      continue;
    }
    if(this.matches(input, "book") || this.matches(input, "cookbook")) {
      if(stage === SIMPLE_STAGE.STARTED) {
        this.say("Do you have the cookbook of the dwarven kitchen with you? Can I have it?");
        return this.cookbookState;
      }

      if(stage === SIMPLE_STAGE.COMPLETE) {
        this.say("Thanks again, for bringing me that book!");
      }
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("You want Bo'ques? Well, you have found him, I'd say.");
      continue;
    }
    if(this.matches(input, "cook")) {
      this.sayAll([
        "I'm preparing the food for all djinn in Ashta'daramai. ...",
        "Therefore I'm what is commonly called a cook, although I do not like that word too much. It is vulgar. I prefer to call myself 'chef'."
      ]);
      continue;
    }
    if(this.matches(input, "chef")) {
      this.say("Chef sounds nice, doesn't it? Well... I must admit I do not really know what it means, but it certainly sounds classy.");
      continue;
    }
    if(this.matches(input, "food")) {
      this.say("I know many recipes for preparing the finest food on Darama and maybe even whole Tibia!");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Gabel used to be king, you know. I must confess I miss those days a bit because I was allowed to carry the title of his royal majesty's personal cook. Ah, those were the days.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("He is my boss. A most loyal customer and a real con... conni... well, a man of taste, at any rate. His favourite dish is Scarabée au Vin served with onions and rice.");
      continue;
    }
    if(this.matches(input, "connoisseur")) {
      this.say("Yes! That's it! I have always trouble with pronouncing that damn word. A conno... conni... ah, hang it all!");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.sayAll([
        "That is our race. It has seen better days, you know. ...",
        "It would have been better for us all if more djinn would share my interest in cooking. But no! Bashing each others' heads in is the only thing they are good at! Vandals and trogo ...trogli ... and cavemen, that's what they are!"
      ]);
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.sayAll([
        "A bunch of ignorants and primitives, that's what they are. You should see the things they eat! ...",
        "You know they serve ketchup with just about every kind of meal! Ketchup! Oh, those barbarians."
      ]);
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("That is us - the loyalists who have have remained faithful to Gabel and to good cooking.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("That accursed traitor! I think there will never be peace until he is completely vanquished. If only he would allow me to cook for him. I would fix him a dinner he would never forget.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("Ah yes. The efreets' notorious fortress. I have never been there. That is no place for an artist such as myself.");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("That is our little fortress - our home. Nice, isn't it? I find it inspirational, although I find the culinary facilities could do with some improvements.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.sayAll([
        "I totally agree with Gabel that djinn and humans can learn from each other. ...",
        "Take cooking, for example. It has such a long tradition among humans - even I could still learn a thing or two from the famous cooks at king Tibianus' court!"
      ]);
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.sayAll([
        "That is a sad story, and like most djinn I dislike talking about it. Let's put it this way. Once there was a great cook who worked hard to prepare the finest meal of his life. ...",
        "But when he found that the product of his efforts did not meet his expectations he just ditched it even though it was wonderfully unique in its own special way. ...",
        "You know what I think? I think Zathroth was a bad cook."
      ]);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It may be that this world is wide and full of adventure, but to be honest I am not at all keen to see it myself. A comfortable lamp to sleep in and a well equipped kitchen is all I need.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.sayAll([
        "Ah yes. That human WAS special, believe me. Did you know I talked to him myself, back in those days? In fact, I even had an argument with him because he dared to insult my work! He drove me mad when he called me a self-indulgent glutton. ...",
        "But you know, eventually we came to respect each other! He taught me to stress quality rather than quantity, and he came to appreciate my 'Chili con Cobra'. Today I know that having met him was a major step forward in my development as a culinary artist."
      ]);
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("I have heard good things about this place. I understand the Caliph is a true gourmet. People who eat good food can't be bad, that's what I say.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Ah yes. I like them well. Especially with a good sauce or in a stew. But they have to be young! Have you tried ancient scarab? Their meat is impossible to chew unless you have teeth made of titanium.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("Ah, the northern cities. One day I will start an extensive culinary expedition there. I have this dream of writing some sort of culinary guide, you know. Isn't that a great idea?");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("No djinn who is in his right state of mind would want to go there? What for? The land is ruled by an undead nut case, and from what I have heard his subjects are no better.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("Apparently he is an undead! And what's worse, he actually chose that fate for himself! Undead! Imagine that! Never sleep, never laugh, and worst of all: Never eat! What a crackpot!");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("Who would like to live in a palace if there is never the delicious smell of freshly prepared food! I would not want to live there. Not for love nor for money.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("As far as I know that is one of the pharaoh's crazy ideas. Just a load of baloney.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Hm. Is that some exotic spice? Hang on, I know! It is a kind of lizard stew - right?");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.sayAll([
        "These mountains are a nice place to live in, but food-wise they are pretty lousy. We basically import everything we eat from the lowlands, trading them for magic trinkets and for gold. ...",
        "The only plants that grow well in these mountains are potatoes, and they are not really my idea of Haute Cuisine."
      ]);
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("Such a shame about that land. It wasn't always a desert, you know. That land was garden, a veritable paradise. Just the thought of the fruit that used to grow there makes my mouth water <sighs>. Well, guess who messed it up.");
      continue;
    }
    if(this.matches(input, "war")) {
      this.say("I have never been much of a warrior, but I will storm into battle swinging my meat cleaver if necessary. We simply must win this war!");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("Ah yes, the trader - right? I remember him. He used to travel the mountains with his mule. A tough haggler and a real skinflint, he was. I thought he had fallen down a cliff with all his money.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("Ah - that guy. You probably don't know it, but nobody around here likes to hear that name. It brings back painful memories, you know. His betrayal was such a heavy blow to us. I think I will never understand what made him do it? It is a mystery.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("You would not believe it, but those lamps are actually quite comfy. And on top of that they are immensely practical! Did you ever try to stash one of your beds into your pocket?");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("That djinn is so engrossed in his work! I constantly have to remind him to eat because if I didn't he would simply forget. Forgetting to eat! Can you imagine that?");
      continue;
    }
    if(this.matches(input, "djema")) {
      this.say("Djema is a nice girl, but she eats so little. It's frustrating, really. Humans and their little stomachs!");
      continue;
    }

  }

}

NPCScript.prototype.recipeState = function*({ player }) {

  /*
   * NPCScript.recipeState
   * Asks the player to fetch the cookbook of the dwarven kitchen
   */

  if(!this.isConfirmation(yield)) {
    this.say("Well, too bad.");
    return this.baseState;
  }

  this.sayAll([
    "Fine! Even though I know so many recipes, I'm looking for the description of some dwarven meals. ...",
    "So, if you could bring me a cookbook of the dwarven kitchen I will reward you well."
  ]);
  DJINN_WAR.setMission(player, MISSION.MARID_COOKBOOK, SIMPLE_STAGE.STARTED);
  return this.baseState;

}

NPCScript.prototype.cookbookState = function*({ player }) {

  /*
   * NPCScript.cookbookState
   * Takes the cookbook, pays three small sapphires and points the player to Fa'hradin
   */

  if(!this.isConfirmation(yield) || !gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.COOKBOOK, 1)) {
    this.say("Too bad. I must have this book.");
    return this.baseState;
  }

  this.sayAll([
    "The book! You have it! Let me see! <browses the book> ...",
    "Dragon Egg Omelette, Dwarven beer sauce... it's all there. This is great! Here is your well-deserved reward. ...",
    "Incidentally, I have talked to Fa'hradin about you during dinner. I think he might have some work for you. Why don't you talk to him about it?"
  ]);
  gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.SMALL_SAPPHIRE, 3);
  DJINN_WAR.setMission(player, MISSION.MARID_COOKBOOK, SIMPLE_STAGE.COMPLETE);
  return this.baseState;

}

NPCScript.prototype.onIdle = function() {

  /*
   * NPCScript.onIdle
   * Returns to his cooking after a player walked away
   */

  this.say("Now, where was I?");

}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Tells a waiting player he only has one head
   */

  this.say(`Whoa. Do I look as if I had two heads? Only one at a time, ${player.getName()}!`);

}

export { NPCScript };
