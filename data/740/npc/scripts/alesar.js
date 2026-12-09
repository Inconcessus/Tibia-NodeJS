import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { DJINN_WAR, FACTION, MISSION, TEAR, THIEF } from "#data/player-storage/quests/djinn-war.js";

const TEAR_OF_DARAMAN = 2346;

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "human", [
    "I used to have illusions about you humans. I thought humans were good, noble creatures. ...",
    "I thought djinns and humans shared a destiny, and that we could live side by side peacefully. ...",
    "But now I have learnt my lesson. I have had the privilege to look deep into the human mind, much deeper than most of my brothers. ...",
    "And guess what! I did not like what I see. You are nothing but a race of cruel, perfidious bloodsuckers who hide their wickedness behind a thin layer of civilisation and so-called humanity. ...",
    "Your race is a blemish on the face of Tibia. The sooner it is gone the better!"
  ] ],
  [ "efreet", [
    "The efreet are those djinn who never fell for Daraman's insidious propaganda. I wish I would have been as smart from the start. ...",
    "But errors can be corrected!"
  ] ],
  [ "marid", [
    "Those among my brothers and sisters who still do not see the truth call themselves the Marid. I used to be one of them, but I left them when the truth dawned upon me. ...",
    "Now I follow Malor, although I would never fight against my kind."
  ] ],
  [ "gabel", [
    "Gabel is a kind-hearted, honest djinn. I would hate to see him die just because he believes in Daraman's lies. ...",
    "After all, I believed them myself. "
  ] ],
  [ "malor", [
    "Malor is overambitious and unnecessarily cruel, but he is the only djinn who could unite our race, so I follow him. ...",
    "The truth is I despise him, but that is of no importance as long as you humans will be exterminated."
  ] ],
  [ "mal'ouquah", [
    "I do not like this place. But then it does not really matter where I am. I have a forge and I don't see any humans. That's all I need. ...",
    "Of course, now you are here. Doesn't help me to feel myself at home here."
  ] ],
  [ "zathroth", [
    "Legend has it that Zathroth was trying to make us beings of unalloyed evil, but he found us to be impure, so he abandoned us and started over. ...",
    "It is not flattering to think we are nothing but examples of bad workmanship, but I see it from a different perspective: Since our god left us on our own it is up to ourselves to forge our destiny. ...",
    "One day Zathroth will look at us in amazement."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Alesar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {

  /*
   * NPCScript.tradeSuccess
   * Thanks the player after a purchase
   */

  return "Thank you. Here you are.";

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughMoney
   * Turns away a purchase the player cannot afford
   */

  return "You do not have enough gold.";

}

NPCScript.prototype.tradeDecline = function(player, item) {

  /*
   * NPCScript.tradeDecline
   * Answers a declined trade
   */

  return "Well, obviously not.";

}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeSuccessSell = function(player, item) {

  /*
   * NPCScript.tradeSuccessSell
   * Pays the player after a sale
   */

  return "Ok. Here is your gold.";

}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItems
   * Turns away a sale of a single item the player does not carry
   */

  return "You don't have one.";

}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItemsPlural
   * Turns away a sale of more items than the player carries
   */

  return "You don't have that many.";

}

NPCScript.prototype.canTrade = function(player) {

  /*
   * NPCScript.canTrade
   * Only deals with players who completed Malor's lamp mission
   */

  return DJINN_WAR.isTrusted(player, FACTION.EFREET);

}

NPCScript.prototype.tradeRefused = function(player, item) {

  /*
   * NPCScript.tradeRefused
   * Refuses any answer to an offer while the player lacks Malor's permission
   */

  return "No chance, human. Malor doesn't want me to trade with strangers.";

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Efreet
   */

  if(!DJINN_WAR.serves(player, FACTION.EFREET)) {
    return null;
  }

  this.say(`What do you want from me, ${player.getName()}?`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Is glad to see the player go
   */

  this.say("Finally.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The Efreet smith who defected from the Marid and sends Baa'leal's recruit after the tear of Daraman
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    let thief = DJINN_WAR.getMission(player, MISSION.EFREET_THIEF);
    let tear = DJINN_WAR.getMission(player, MISSION.EFREET_TEAR);

    if(this.matches(input, "name")) {
      this.say("My name is none of your business.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("What does it look like, fool? I'm a smith! But I won't sell you anything until Malor orders me otherwise.");
      continue;
    }
    if(this.matches(input, "permission")) {
      this.say("I won't sell you anything, human. Malor doesn't want me to trade with strangers.");
      continue;
    }
    if(this.matches(input, "haroun")) {
      this.say("Haroun? What? You know ... where do you know that name from? Did he send you?");
      return this.harounState;
    }
    if(this.matches(input, "ashta", "daramai")) {
      if(tear === TEAR.NOT_STARTED) {
        this.say("I used to live in Ashta'daramai. That was before I realised the extent of my blindness.");
      } else {
        this.sayAll([
          "Ashta'daramai is Gabel's fortress which lies to the north. ...",
          "Of course you cannot enter it through the front door. ...",
          "But from my time there, I know that there is also an unguarded back door in the north of the fortress."
        ]);
      }
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      if(thief === THIEF.COMPLETE && tear === TEAR.NOT_STARTED) {
        this.offerMission();
        return this.missionOfferState;
      }

      this.say("Baa'leal is Malor's lieutenant. Unflinchingly loyal, but not quite as clever as he thinks he is.");
      continue;
    }
    if(this.matches(input, "mission")) {
      if(thief === THIEF.COMPLETE && tear === TEAR.NOT_STARTED) {
        this.offerMission();
        return this.missionOfferState;
      }

      if(tear > TEAR.NOT_STARTED && tear < TEAR.COMPLETE) {
        this.say("Did you find the tear of Daraman?");
        return this.tearState;
      }

      if(tear === TEAR.COMPLETE) {
        this.say("Don't forget to talk to Malor concerning your next mission.");
      }
      continue;
    }
    if(this.matches(input, "gem") || this.matches(input, "tear")) {
      if(tear > TEAR.NOT_STARTED && tear < TEAR.COMPLETE) {
        this.say("Did you find the tear of Daraman?");
        return this.tearState;
      }
      continue;
    }
    if(this.matches(input, "work")) {
      if(tear === TEAR.COMPLETE) {
        this.say("Don't forget to talk to Malor concerning your next mission.");
      }
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("That is my name. So what!");
      continue;
    }
    if(this.matches(input, "trade")) {
      this.say("I won't sell you anything, human. Malor doesn't want me to trade with strangers.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("One day we will teach your race a lesson it will never forget.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("We need a strong king to unite us in our struggle against the humans.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("One day we djinn will rid this world of evil.");
      continue;
    }
    if(this.matches(input, "darashia") || this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel") || this.matches(input, "ankrahmun")) {
      this.say("I don't care about human cities. If I had my way, they would all be burnt to down today.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The pharaoh in Ankrahmun is a dangerous fool. Just your typical human, in other words.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("So?");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("What are you talking about? More human pseudo-philosophical flapdoodle?");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("I like them. They are peaceful, but if they are provoked they fight ferociously. And they are know to eat humans!");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("These mountains are our refuge from those pesky humans. Too bad there are always some who come up here anyway. You, for example.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("The desert Kha'labal was once a beautiful land, but it was devastated in the course of the war. Damn humans! This is all your fault!");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("I remember him. He was a greedy, double-dealing hyena. As far as I know his bleached bones are now lying somewhere in the Kha'labal.");
      continue;
    }
    if(this.matches(input, "djema")) {
      this.say("Djema? Well - I suppose she is the only human I still like. But she has been brought up by djinns. Who knows - perhaps humans can learn.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("I miss Bo'ques' cooking, but not his pompous airs and graces.");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("Fa'hradin, that old cynic is way too smart to believe in Daraman's lies. He should reconsider his loyalties.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Don't you dare mention Daraman in my presence, human. I am through with his insidious lies and through with your accursed race!");
      continue;
    }
    if(this.matches(input, "wares") || this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "smith") || this.matches(input, "equipment") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I sell and buy weapons, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("At this time I'm only selling ice rapiers and serpent swords. But I would buy scimitars, giant swords, serpent swords, poison daggers, knight axes, dragon hammers and skull staffs from you.");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling only ancient shields. But I buy tower shields, black shields, ancient shields and vampire shields.");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am buying and selling dark armors. But I would also buy a knight armor from you.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am buying and selling dark helmets. Furthermore I'm buying warrior helmets, strange helmets and mystic turbans.");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("At this time I'm only buying knight legs.");
      continue;
    }

  }

}

NPCScript.prototype.offerMission = function() {

  /*
   * NPCScript.offerMission
   * Asks whether the player is prepared to steal the tear of Daraman
   */

  this.sayAll([
    "So Baa'leal thinks you are up to do a mission for us? ...",
    "I think he is getting old, entrusting human scum such as you are with an important mission like that. ...",
    "Personally, I don't understand why you haven't been slaughtered right at the gates. ...",
    "Anyway. Are you prepared to embark on a dangerous mission for us?"
  ]);

}

NPCScript.prototype.harounState = function*() {

  /*
   * NPCScript.harounState
   * Throws out a player who claims Haroun sent them
   */

  if(this.isConfirmation(yield)) {
    this.say("Treacherous liar! You would not be here if you had really talked to him. Get out of my sight or I will test my latest sabre on you!");
    return;
  }

  this.say("<sighs> Of course not. How could you ... Well, at least you are honest, human. I appreciate that.");
  return this.baseState;

}

NPCScript.prototype.missionOfferState = function*({ player }) {

  /*
   * NPCScript.missionOfferState
   * Sends the player into Ashta'daramai to steal the tear of Daraman
   */

  if(!this.isConfirmation(yield)) {
    this.say("Then not.");
    return this.baseState;
  }

  this.sayAll([
    "All right then, human. Have you ever heard of the 'Tears of Daraman'? ...",
    "They are precious gemstones made of some unknown blue mineral and possess enormous magical power. ...",
    "If you want to learn more about these gemstones don't forget to visit our library. ...",
    "Anyway, one of them is enough to create thousands of our mighty djinn blades. ...",
    "Unfortunately my last gemstone broke and therefore I'm not able to create new blades anymore. ...",
    "To my knowledge there is only one place where you can find these gemstones - I know for a fact that the Marid have at least one of them. ...",
    "Well... to cut a long story short, your mission is to sneak into Ashta'daramai and to steal it. ...",
    "Needless to say, the Marid won't be too eager to part with it. Try not to get killed until you have delivered the stone to me."
  ]);
  DJINN_WAR.setMission(player, MISSION.EFREET_TEAR, TEAR.SEARCHING);
  return this.baseState;

}

NPCScript.prototype.tearState = function*({ player }) {

  /*
   * NPCScript.tearState
   * Takes the tear of Daraman and sends the player on to Malor, or offers to explain the mission again
   */

  if(this.isConfirmation(yield)
    && DJINN_WAR.getMission(player, MISSION.EFREET_TEAR) === TEAR.FOUND
    && gameServer.world.exchangeSystem.takeItems(player, TEAR_OF_DARAMAN, 1)) {
    this.sayAll([
      "So you have made it? You have really managed to steal a Tear of Daraman? ...",
      "Amazing how you humans are just impossible to get rid of. Incidentally, you have this character trait in common with many insects and with other vermin. ...",
      "Nevermind. I hate to say it, but it you have done us a favour, human. That gemstone will serve us well. ...",
      "Baa'leal, wants you to talk to Malor concerning some new mission. ...",
      "Looks like you have managed to extended your life expectancy - for just a bit longer."
    ]);
    DJINN_WAR.setMission(player, MISSION.EFREET_TEAR, TEAR.COMPLETE);
    return this.baseState;
  }

  this.say("As I expected. You haven't got the stone. Shall I explain your mission again?");
  return this.missionOfferState;

}

NPCScript.prototype.onIdle = function() {

  /*
   * NPCScript.onIdle
   * Scorns a player who walked away
   */

  this.say("Humans...");

}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Tells a waiting player to shut up until it is their turn
   */

  this.say(`I am already talking to one of you creeps. So shut up until it is your turn, ${player.getName()}.`);

}

export { NPCScript };
