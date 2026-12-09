import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "job", [
    "I am a trader. Not a popular job around here since it involves dealing with humans, but I don't mind. I rather sit here than have my brain bashed out in this childish war. ...",
    "If you have the permission of Malor to trade with us, I will buy all magical equipment you have to offer."
  ] ],
  [ "malor", [
    "Malor is our leader. He is driven by greed and by ambition. He is clever, though. Personally, I sided with him because Daraman's creed did not appeal to me. ...",
    "'Everybody for himself' is my motto. As an Efreet, I can do what I want. No artificial moral restraints. I take what I want."
  ] ],
  [ "ashta'daramai", [
    "Ashta'daramai is the name of the Marids' fortress. Gabel tore his former fortress down and erected Ashta'daramai in its place. ...",
    "Personally I preferred the older fortress, but it does not make much difference. If our side wins the war it will be torn down anyway."
  ] ],
  [ "human", [
    "Humans are selfish, greedy and unnecessarily cruel. In other words, they resemble us in many ways. ...",
    "Unlike other Efreet I would not kill a human just for the fun of it. However, I would not hesitate to do it if it seemed profitable. No offence."
  ] ],
  [ "zathroth", [
    "The legends say Zathroth abandoned the djinn because they were way too headstrong. I like that story - for two reasons. ...",
    "Firstly, it shows that we have independent minds. ...",
    "And secondly, it shows that we djinn are free to choose our own destinies. ...",
    "No gods, no ties, no rules. We can do as we please and be who we want."
  ] ],
  [ "daraman", [
    "Of course I know Daraman. How could I ever forget him. I was there, remember? ...",
    "The man was a dangerous fool. At first I laughed, but I soon realised that one by one my brothers started to believe his nonsense. 'Solidarity and brotherly love' - Yeah right."
  ] ],
  [ "kha'zeel", [
    "Djinns have lived in these mountains, called Kha'zeel, for as long as anyone can remember. ...",
    "Humans rarely come up here, and few djinn care to travel down to the Kha'labal. It is probably better this way. For both our races."
  ] ],
  [ "alesar", [
    "Ah yes - Alesar... Everybody here is really excited because of him. These fools seem to believe that winning the war will be a trifle now Malor is back and we have Alesar on our side. I am far more cautious. ...",
    "I don't think Alesar is trying to double-cross us, but I have a bad feeling about him. I still don't understand what made him switch sides."
  ] ],
  [ "fa'hradin", [
    "I feel a strange kind of respect for Fa'hradin even though he is a Marid. He is more level-headed and clear-sighted than most Efreet I know. ...",
    "I don't know what made him side with Gabel, but he is the only djinn I miss. ...",
    "In fact he was one of the few djinn I ever liked."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Yaman's lightweight conversation script.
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

  return "Good. Here you are.";

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughMoney
   * Turns away a purchase the player cannot afford
   */

  return "You do not have enough gold, human!";

}

NPCScript.prototype.tradeDecline = function(player, item) {

  /*
   * NPCScript.tradeDecline
   * Answers a declined trade
   */

  return "As you wish.";

}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeSuccessSell = function(player, item) {

  /*
   * NPCScript.tradeSuccessSell
   * Pays the player after a sale
   */

  return "Good. Here is your money.";

}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItems
   * Turns away a sale of a single item the player does not carry
   */

  return "You do not have one, human!";

}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItemsPlural
   * Turns away a sale of more items than the player carries
   */

  return "You do not have that many, human!";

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

  return "I'm sorry, but you don't have Malor's permission to trade with me.";

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Efreet
   */

  if(!DJINN_WAR.serves(player, FACTION.EFREET)) {
    return null;
  }

  this.say(`Well, if it isn't a human. Greetings, ${player.getName()}!`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Sees the player off
   */

  this.say("Goodbye human.");

}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * The Efreet trader who buys magical equipment from the trusted
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "name")) {
      this.say("I'm called Yaman.");
      continue;
    }
    if(this.matches(input, "yaman")) {
      this.say("That is my name.");
      continue;
    }
    if(this.matches(input, "permission")) {
      this.say("I am not allowed to buy anything from you unless Malor gave you the permission to trade with us.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("Curious how we have changed physically in the course of time, isn't it? But the fact that we have different skin colours cannot hide the fact that Efreet and Marid are still related by blood.");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("I do not hate the Marid - not more than anybody else, anyhow. I joined the Efreet because it seemed the logical thing to do.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("Even though Malor would never admit it, Gabel is a strong and charismatic leader. We cannot win this war as long as he is alive.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The djinns do not have kings these days. Gabel renounced his right to the title - a clever move. Malor would love to proclaim himself king, but he does not have the authority to do it. Perhaps one day he will.");
      continue;
    }
    if(this.matches(input, "djinn") || this.matches(input, "war")) {
      this.say("My race is stuck in a vicious civil war. As long as this war hasn't ended the djinn are too self-absorbed to deal with other races.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("Mal'ouquah is the name of this place. Malor built it - hence the name. It means 'Malor's rage'.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("This world is our playground.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("The wealth of Darashia is proverbial. I have my own little plans with it.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Some people find scarabs fascinating. Exactly why is simply beyond me.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore")) {
      this.say("That is a human city, isn't it? I'd like to see it.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "carlin")) {
      this.say("Isn't that a city built by dwarves?");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("I understand that city was built by elves.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Ankrahmun is the oldest human settlement in Tibia. I remember how surprised we were when we found that humans were capable of building such fine cities.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("They say that pharaoh established his own religion. Amazing. We djinn are notoriously given to pride, but no djinn would ever have the arrogance to proclaim himself god.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("They say that palace has turned into a home for the living dead under the new pharaoh's rule.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Hm. I don't know about this, human.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("The Kha'labal we know today was created at the height of the djinn war. Not exactly a glorious chapter in the war's history.");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("Melchior tried to double-cross us. That worm! He paid his treachery dearly. No human messes with the Efreet and lives to tell the tale.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("Bo'ques. The fat cook. Exactly how he fits into the freaky ascetiscim of the Marid is beyond me.");
      continue;
    }
    if(this.matches(input, "haroun")) {
      this.say("Haroun. That name rings a bell. Isn't he Alesar brother? They used to be inseparable.");
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.say("Baa'leal is our side's commander-in-chief. No wonder I can't be asked to join the service.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("Yes - djinns sleep in lamps. How long did it take you to work that one out?");
      continue;
    }
    if(this.matches(input, "wares") || this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "equipment") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("My task is to buy and sell supplies. We are dealing with magical equipment like rings, amulets and some special items.");
      continue;
    }
    if(this.matches(input, "amulets")) {
      this.say("I'm selling and buying strange talismans, silver amulets, protection amulets and dragon necklaces.");
      continue;
    }
    if(this.matches(input, "rings")) {
      this.say("I'm selling and buying might rings, energy rings, life rings, time rings, dwarven rings and rings of healing.");
      continue;
    }
    if(this.matches(input, "special")) {
      this.say("I'm currently looking for some special items. Do you have any ankhs or a mysterious fetish?");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Dismisses a player who walked away
   */

  this.say("Farewell, human.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Dismisses a player who walked away
   */

  this.say("Farewell, human.");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Tells a waiting player to wait their turn
   */

  this.say(`One at a time, human. Wait until I have time for you, ${player.getName()}.`);

}

export { NPCScript };
