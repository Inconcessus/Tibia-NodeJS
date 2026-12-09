import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const WATCH = 2036;

const PRICED_RESPONSES = new Map([
  [ "how are you", { text: "Thank you very much. How kind of you to care about me. I am fine, thank you.", price: 5 } ],
  [ "sell", { text: "Sorry, I have nothing to sell.", price: 5 } ],
  [ "job", { text: "I do some work now and then. Nothing unusual, though.", price: 5 } ],
  [ "help", { text: "I am deeply sorry, I can't help you.", price: 5 } ],
  [ "monster", { text: "UH! What a terrifying topic. Please let us speak about something more pleasant, I am a weak and small woman after all.", price: 5 } ],
  [ "dungeon", { text: "UH! What a terrifying topic. Please let us speak about something more pleasant, I am a weak and small woman after all.", price: 5 } ],
  [ "sewer", { text: "What gives you the impression, I am the kind of women, you find in sewers?", price: 5 } ],
  [ "god", { text: "You should ask about that in one of the temples.", price: 5 } ],
  [ "king", { text: "The king, that lives in this fascinating castle? I think he does look kind of cute in his luxurious robes, doesn't he?", price: 10 } ],
  [ "benjamin", { text: "He is a little simple minded but always nice and well dressed.", price: 5 } ],
  [ "gorn", { text: "He should really sell some stylish gowns or something like that. We Tibians never get some clothing of the latest fashion. It's a shame.", price: 5 } ],
  [ "quentin", { text: "I don't understand this lonely monks. I love company too much to become one. He, he, he!", price: 5 } ],
  [ "bozo", { text: "Oh, isn't he funny? I could listen to him the whole day.", price: 5 } ],
  [ "rumour", { text: "I am a little shy and so don't hear many rumors", price: 5 } ],
  [ "rumor", { text: "I am a little shy and so don't hear many rumors", price: 5 } ],
  [ "gossip", { text: "I am a little shy and so don't hear many rumors", price: 5 } ],
  [ "weapon", { text: "I know so little about weapons, so tell me something about weapons, please.", price: 5 } ],
  [ "magic", { text: "I believe that love is stronger then all magic, don't you agree?", price: 5 } ],
  [ "tibia", { text: "I would like to visit the beach more often, but I guess it's too dangerous.", price: 5 } ],
  [ "castle", { text: "I love this castle! It's so beautiful.", price: 5 } ],
  [ "muriel", { text: "Powerful sorcerers frighten me a little.", price: 5 } ],
  [ "elane", { text: "I personally think it's inappropriate for a woman to become a warrior, what do you think about that?", price: 5 } ],
  [ "marvik", { text: "Druids seldom visit a town, what do you know about druids?", price: 5 } ],
  [ "gregor", { text: "I like brave fighters like him.", price: 5 } ],
  [ "noodles", { text: "Oh, he is sooooo cute!", price: 5 } ],
  [ "dog", { text: "I like dogs, the little ones at least. Do you like dogs, too?", price: 5 } ],
  [ "poodle", { text: "I like dogs, the little ones at least. Do you like dogs, too?", price: 5 } ],
  [ "excalibug", { text: "Oh, I am just a girl and know nothing about magic swords and such things.", price: 10 } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Aruda's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);
  this.waitingForHairAnswer = false;

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  if(player.getSex().isFemale()) {
    this.say(`Oh, hello ${player.getName()}, your hair looks great! Who did it for you?`);
    this.waitingForHairAnswer = true;
  } else {
    this.say(`Oh, hello, handsome! It's a pleasure to meet you ${player.getName()}.`);
    this.waitingForHairAnswer = false;
  }
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye. I really hope we'll talk again soon.");
}

NPCScript.prototype.beginTheft = function(context, text, price) {
  this.say(text);
  context.price = price;
  return this.theftState;
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    if(this.waitingForHairAnswer) {
      this.waitingForHairAnswer = false;
      this.say("I would never have guessed that.");
      continue;
    }

    if(PRICED_RESPONSES.has(input)) {
      let response = PRICED_RESPONSES.get(input);
      return this.beginTheft(context, response.text, response.price);
    }

    if(this.matches(input, "name")) {
      return this.beginTheft(context, player.getSex().isFemale() ? "I am Aruda." : "I am a little sad, that you seem to have forgotten me, handsome. I am Aruda.", 5);
    }
    if(this.matches(input, "aruda")) {
      return this.beginTheft(context, player.getSex().isFemale() ? "Yes, that's me!" : "Oh, I like it, how you say my name.", 5);
    }
    if(this.matches(input, "sam")) {
      return this.beginTheft(context, player.getSex().isFemale() ? "He is soooo strong! What muscles! What a body! Did you ask him for a date?" : "He is soooo strong! What muscles! What a body! On the other hand, compared to you he looks quite puny.", 5);
    }
    if(this.matches(input, "fuck")) {
      return this.beginTheft(context, player.getSex().isFemale() ? "Uhm, let us change the subject, please." : "Oh, you little devil, stop talking like that! <blush>", 20);
    }
    if(this.matches(input, "kiss")) {
      if(!player.getSex().isFemale()) {
        return this.beginTheft(context, "Oh, you little devil, stop talking like that! <blush>", 20);
      }
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Please don't be so rude to look for the time if you are talking to me.");
      return this.watchState;
    }
    if(this.matches(input, "news")) {
      this.say("You should ask Oswald about news. He loves them.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("As far as I know, he is working in the castle.");
      continue;
    }
    if(this.matches(input, "thief") || this.matches(input, "theft")) {
      this.say("Oh, sorry, I have to hurry, bye!");
      return null;
    }
    if(this.matches(input, "partos")) {
      this.say("I ... don't know someone named like that.");
      return this.partosState;
    }
    if(this.matches(input, "yenny")) {
      this.say("Yenny? I know no Yenny, nor have I ever used that name! You have mistook me with someone else.");
      return null;
    }

  }

}

NPCScript.prototype.theftState = function*({ player, price }) {

  yield;

  if(!gameServer.world.exchangeSystem.takeGold(player, price)) {
    this.say("Oh, I just remember I have some work to do, sorry. Bye!");
    return null;
  }

  this.say("Oh, sorry, I was distracted, what did you say?");
  return this.baseState;

}

NPCScript.prototype.watchState = function*({ player }) {

  while(true) {
    yield;

    if(gameServer.world.exchangeSystem.takeItems(player, WATCH, 1)) {
      this.say("Take some time to talk to me!");
      return this.baseState;
    }
  }

}

NPCScript.prototype.partosState = function*() {

  while(true) {
    let input = yield;

    if(input !== "spouse" && input !== "girlfriend") {
      continue;
    }

    this.say("Well ... I  might have known him a little .. but there was nothing serious.");
    break;
  }

  while((yield) !== "fruit") {
    continue;
  }

  this.say("I remember that grapes were his favourites. He was almost addicted to them.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please be nice and wait a minute. I'll be right with you ${player.getName()}.`);
}

NPCScript.prototype.onIdle = function() {
  this.say("I hope to see you soon.");
}

NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
