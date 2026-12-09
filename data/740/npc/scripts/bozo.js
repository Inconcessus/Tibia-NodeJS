import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

// What the royal jester charges for each of his three jokes
const TAX = 50;
const LESSEN_YOUR_LOAD = 200;
const MACE_OF_THE_FURY = 250;

// The 'mace of the fury' is a rolling pin, and he does not mention that until it is in your hands
const ITEM_ID = Object.freeze({ ROLLING_PIN: 2570 });

// He claims to be overqualified for whatever the visitor happens to be
const OVERQUALIFIED = new Map([
  [ VOCATION.PALADIN, "I wanted to become a paladin, too, but I was overqualified!" ],
  [ VOCATION.SORCERER, "I wanted to become a sorcerer, too, but I was overqualified!" ],
  [ VOCATION.DRUID, "I wanted to become a druid, too, but I was overqualified!" ],
  [ VOCATION.KNIGHT, "I wanted to become a knight, too, but I was overqualified!" ]
]);

const JIBES = new Map([
  [ VOCATION.PALADIN, "They are the king's favourites, because they know how to 'bow'." ],
  [ VOCATION.SORCERER, "The good thing about them is that they can't be at two places at the same time." ],
  [ VOCATION.DRUID, "If you are in Druidville, do as the rabbits do." ],
  [ VOCATION.KNIGHT, "Did you notice that old knights have their scars just on their backs?" ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Bozo, the royal jester. Three of his answers are him taking money off a visitor and
   * every one of them is a joke at their expense, so none of them is an ordinary trade
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  if(player.getSex().isFemale()) {
    this.say(`Hello, hello, hello, little lady ${player.getName()}!`);
    return;
  }

  this.say(`Hi there, how's it hanging, ${player.getName()}!`);

}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Remember: A joke a day keeps the ghouls away!");
}

NPCScript.prototype.answerVocation = function(player, vocation) {

  /*
   * NPCScript.answerVocation
   * He has one line for a visitor of that vocation and a different one for everybody else
   */

  if(player.getVocation().isBaseVocation(vocation)) {
    this.say(OVERQUALIFIED.get(vocation));
    return;
  }

  this.say(JIBES.get(vocation));

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * His jokes are keywords; what is left here is the three he charges for and the ones that turn on
   * who is standing in front of him
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am the royal jes ... uhm ... the royal tax-collector! Do you want to pay your taxes?");
      return this.taxState;
    }
    if(this.matches(input, "magic") || this.matches(input, "spell")) {
      this.say(`I actually know some spells! Do you want to learn how to 'lessen your load' for ${LESSEN_YOUR_LOAD} gold?`);
      return this.lessenYourLoadState;
    }
    if(this.matches(input, "weapon")) {
      this.say(`Do you want to buy a 'mace of the fury' for ${MACE_OF_THE_FURY} gold?`);
      return this.maceState;
    }
    if(this.matches(input, "jester") || this.matches(input, "fool")) {
      this.say("Do you wish to join the fools' guild?");
      return this.guildState;
    }
    if(this.matches(input, "lady")) {
      if(player.getSex().isFemale()) {
        this.say("Has any man said to you that you're not only beautiful but also intelligent?");
        return this.complimentState;
      }

      this.say("Well, you don't behave ladylike just because you dress like one!");
      continue;
    }
    if(this.matches(input, "kiss")) {
      if(player.getSex().isFemale()) {
        this.say("Do you want to kiss me?");
        return this.kissState;
      }

      this.say("Uh, go away!");
      return null;
    }
    if(this.matches(input, "paladin")) {
      this.answerVocation(player, VOCATION.PALADIN);
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.answerVocation(player, VOCATION.SORCERER);
      continue;
    }
    if(this.matches(input, "druid")) {
      this.answerVocation(player, VOCATION.DRUID);
      continue;
    }
    if(this.matches(input, "knight")) {
      this.answerVocation(player, VOCATION.KNIGHT);
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I know the newest jokes in tibia.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine, the gods are with me.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Sell? Hmm, I know a little about magic and by chance I can sell you a truly unusual weapon.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Isn't he the author of the book 'fun with demons'?");
      continue;
    }
    if(this.matches(input, "stephan")) {
      this.say("He is kind of a father figure to me. Of course he denies all kinship to me.");
      continue;
    }
    if(this.matches(input, "steve")) {
      this.say("He's a smart one. I heared he hid in a foreign country as the first bugs showed up.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Bozo. But it's more than a name, it's a lifestyle to me!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Since you met me it is happy hour for you.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am a jester, not a doctor!");
      continue;
    }
    if(this.matches(input, "joke")) {
      this.say("I know some 'monstrous' jokes!");
      continue;
    }
    if(this.matches(input, "idiot")) {
      this.say("To me it's just a profession, but for you it's a state of mind!");
      continue;
    }
    if(this.matches(input, "wish")) {
      this.say("If you have a wish to CIP just write a letter and place it in a dustbin of your choice.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I am not foolish enough to believe in the existence of this weapon.");
      continue;
    }
    if(this.matches(input, "wallcarving")) {
      this.say("Oh, I saw some demoncarvings in the dungeons as I hid there after a little joke on old Stutch.");
      continue;
    }
    if(this.matches(input, "demoncarving")) {
      this.say("Yes, they showed demons, seven actually, dancing around a sword! In a flaming pit of some kind.");
      continue;
    }
    if(this.matches(input, "flaming", "pit")) {
      this.say("Ah, don't ask me! Usually mages and mystics know more about such stuff.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("I know a lot of monster jokes. Just tell me a monster's name, come on.");
      continue;
    }
    if(this.matches(input, "demon")) {
      this.say("Why are the experienced heroes quicker than others? ... The demons love fast food!");
      continue;
    }
    if(this.matches(input, "ghoul")) {
      this.say("Where do the ghouls buy their robes? ... In a Boooohtique!");
      continue;
    }
    if(this.matches(input, "dragon")) {
      this.say("Why do dragons breathe fire? ... They ate too many sorcerers in chili sauce!");
      continue;
    }
    if(this.matches(input, "skeleton")) {
      this.say("Why do skeletons flee if wounded? ... They are so spineless!");
      continue;
    }
    if(this.matches(input, "orc")) {
      this.say("Why do orcs have green skin? ... They ate at Frodo's!");
      continue;
    }
    if(this.matches(input, "cyclops")) {
      this.say("How many eyes does a cyclops have? ... One for each IQ point of their opponents!");
      continue;
    }
    if(this.matches(input, "beholder")) {
      this.say("Why are beholders so ugly? ... Because their mom and dad were beholders, too!");
      continue;
    }
    if(this.matches(input, "rat")) {
      this.say("Why does the rat have a wooden leg? ... Because it is a former pirate!");
      continue;
    }
    if(this.matches(input, "spider")) {
      this.say("Why did the spider cross the road? ... Because it ... oh you already know this one!?");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("Why do trolls live underground? ... Because on the ground there are so many PKs!");
      continue;
    }
    if(this.matches(input, "wolf")) {
      this.say("Why do the wolves howl? ... Hey, if you're online that long you can't help but behave that way!");
      continue;
    }
    if(this.matches(input, "mino")) {
      this.say("What do all little minotaurs want to become when they are grown-ups? ... Cowboys, of course!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("If you are a bad jester you get a chance to visit them now and then.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Good place for picking up apples and women.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("If you believe half the rumours he's spreading, you are going to get in a lot of trouble.");
      continue;
    }
    if(this.matches(input, "update")) {
      this.say("Hey! I am supposed to make the jokes here!");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I better make no jokes about THIS matter.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Nah, no jests about His Royal Highness.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Did you know that he now sells a 'power axe of doom'? Run and buy it, he has only three in store.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He would make a fine jester, too.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He sells spell scrolls each day at midnight, but you have to address him that very second.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He's my baby brother. If you tell him I sent you, he will grant you an extra spell or two.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Thats me: Bozo, the jester!");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I rarely leave the castle. It's a real stress to be popular like me.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is my home. A place fit for a jester and all other fools. Feel welcome.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Better don't mess with sorcerers!");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("She's pretty but has a kind of too burning affection for my taste.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Humourless old guy! Once turned me into a frog for painting his distasteful cave in pink.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("A man of steel, with a stomach of wax. Never offer him a beer!");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("Hey, the little one is almost as funny as me!");
      continue;
    }
    if(this.matches(input, "dog") || this.matches(input, "poodle")) {
      this.say("Are we talking about Noodles?");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("Since the first guild showed up there's a great demand for jesters and fools to join them.");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("Peeew! That sounds disgusting! Are you a cook at Frodo's?");
      continue;
    }
    if(this.matches(input, "necromant")) {
      this.say("Don't feed the necromants.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("I had a cousin named like that.");
      continue;
    }
    if(this.matches(input, "cousin")) {
      this.say("He died some years ago.");
      continue;
    }

  }

}

NPCScript.prototype.taxState = function*({ player }) {

  /*
   * NPCScript.taxState
   * There is no royal tax. He drinks it
   */

  if(!this.isConfirmation(yield)) {
    this.say("Well, perhaps later.");
    return this.baseState;
  }

  this.chargeFor(player, TAX,
    "Thank you very much. I will have a drink or two on your health!",
    "Come back, when you have enough money.");

  return this.baseState;

}

NPCScript.prototype.lessenYourLoadState = function*({ player }) {

  /*
   * NPCScript.lessenYourLoadState
   * The spell is that he takes the gold: the load he lessens is the visitor's purse
   */

  if(!this.isConfirmation(yield)) {
    this.say("You don't know what offer you have passed!");
    return this.baseState;
  }

  this.chargeFor(player, LESSEN_YOUR_LOAD,
    "Here you are, I already lessened your load.",
    "Come back, when you have enough money.");

  return this.baseState;

}

NPCScript.prototype.maceState = function*({ player }) {

  /*
   * NPCScript.maceState
   * The 'mace of the fury' at last: a rolling pin, for the price of a real weapon
   */

  if(!this.isConfirmation(yield)) {
    this.say("You dont know what offer you have passed!");
    return this.baseState;
  }

  let pin = gameServer.database.createThing(ITEM_ID.ROLLING_PIN);

  if(pin === null) {
    return this.baseState;
  }

  if(!player.equipment.hasSufficientInventorySpace([ pin ])) {
    pin.cleanup();
    this.say("Come back, when you have enough money.");
    return this.baseState;
  }

  if(!this.chargeFor(player, MACE_OF_THE_FURY,
    "And here it is, it suits you well!",
    "Come back, when you have enough money.")) {
    pin.cleanup();
    return this.baseState;
  }

  if(!gameServer.world.questSystem.addQuestReward(player, pin)) {
    pin.cleanup();
  }

  return this.baseState;

}

NPCScript.prototype.guildState = function*() {

  /*
   * NPCScript.guildState
   * Either way round, the answer is that the visitor is a fool already
   */

  if(this.isConfirmation(yield)) {
    this.say("Sorry, you already are a member.");
    return this.baseState;
  }

  this.say("Well, you are already a member anyway.");

  return this.baseState;

}

NPCScript.prototype.kissState = function*() {

  if(this.isConfirmation(yield)) {
    this.say("Uh, oh! ... I am seeing stars!");
    gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
    return this.baseState;
  }

  this.say("Pah, I didn't want to kiss you anyway!");

  return this.baseState;

}

NPCScript.prototype.complimentState = function*() {

  if(this.isConfirmation(yield)) {
    this.say("This is a world of fantasy and full of surprises!");
    return this.baseState;
  }

  this.say("Well, think about it!");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Wait and listen to my jokes, I am sooooo funny!");
}

NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * He takes a man leaving and a woman leaving equally badly, in different words
   */

  if(player.getSex().isMale()) {
    this.say("How did he do that??");
    return;
  }

  this.say("Women! They all do that to me!");

}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

export { NPCScript };
