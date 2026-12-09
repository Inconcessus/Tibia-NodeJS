import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION, STANDING } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "marid", [
    "Marid? When? Where? How many? RED ALERT! ...",
    "Hey! There is nobody here! Don't do that again, human!"
  ] ],
  [ "ankrahmun", [
    "I know that damn city well. A long time ago we laid siege to it. ...",
    "We would have taken it, but those traitorous humans allowed a Marid garrison to entrench itself there, and we never managed to throw them out. Cowards and traitors the lot of them."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ubaid's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player, input) {

  /*
   * NPCScript.onFocus
   * Welcomes the Efreet, lets in a human who knows the word of greeting and sends off the rest
   */

  let standing = DJINN_WAR.getStanding(player);

  // Sworn Efreet are let in whatever tongue they use
  if(standing === FACTION.EFREET) {
    this.say(`Still alive, ${player.getName()}?`);
    return;
  }

  // Only the djinn word of greeting gets a human any further; the common tongue is turned away
  if(!this.matches(input, "djanni'hah")) {
    this.say(`Shove off, little one! Humans are not welcome here, ${player.getName()}!`);
    return null;
  }

  // A stranger who parrots the word without having earned it is mocked and sent off
  if(standing === STANDING.NONE) {
    this.say(`Hmmm? Is this human ${player.getName()} trying to say something? I don't think so.`);
    return null;
  }

  // Knows the word - learned it, or serves the Marid - so he grudgingly lets it pass
  this.say(`What? You know the word, ${player.getName()}? All right then - I won't kill you. At least, not now.`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Hails Malor on the player leaving
   */

  this.say("Hail King Malor! See you on the battlefield, human worm.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The gatekeeper of Mal'ouquah, who swears humans to the Efreet
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "gate") || this.matches(input, "pass") || this.matches(input, "door") || this.matches(input, "enter") || this.matches(input, "join") || this.matches(input, "follow")) {
      if(DJINN_WAR.serves(player, FACTION.EFREET)) {
        this.say("You already pledged loyalty to king Malor!");
        continue;
      }

      this.sayAll([
        "Only the mighty Efreet, the true djinn of Tibia, may enter Mal'ouquah! ...",
        "All Marids and little worms like yourself should leave now or something bad may happen. Am I right?"
      ]);
      return this.gateState;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Ubaid. Why do you want to know that, human? Hmm... suspicious.");
      continue;
    }
    if(this.matches(input, "ubaid")) {
      this.say("That is my name. I don't like it when a human pronounces it.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Well, what do you think? I keep watch around here to make sure people like you don't enter.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "malor")) {
      this.say("Well, Malor is not officially king of all djinn yet, but now our beloved leader is back that is a mere formality.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("We are a race of rulers and dominators! Or at least we, the Efreet, are!");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("The Efreet are the true djinn! Those namby-pamby milksops who call themselves the Marid and still follow Gabel, no longer deserve the honour to call themselves djinn.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("I used to serve under Gabel, but he is no longer my king. If that wacky wimp should ever come here to Mal'ouquah I will personally... you know... turn him away. Yes!");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("This place is our home, and as long as I'm here no meddler will trespass!");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("The Marids' hideout, isn't it? I have never been there, but I am sure one day I will. That will be the day Ashta'daramai falls into our hands!");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("You are an inferior race of feeble, scheming jerks. No offence.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth is our father! Of course, the son always has a right to hate his father, right?");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("This world is ours by right, and we will take it!");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("How dare you utter that name in my presence, human. Don't strain my patience, worm! You may know the secret word, but... who knows... it is always possible that your head is torn off in some terrible accident.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("A human settlement to the west? I have not been there yet, but when I do I'm sure I will be remembered.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("They make good pets if you know how to keep them. Did you know they just adore human flesh?");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("Isn't that the name of some petty human settlement?");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("They say Ankrahmun is now ruled by a crazy pharaoh who wants to tell his whole people into drooling undead. That's humans. Sickos and weirdos the lot of them.");
      continue;
    }
    if(this.matches(input, "palace") || this.matches(input, "temple")) {
      this.say("One day we will sack that place and burn it to the ground.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("I think I've heard that term before. Has to do with that weirdo pharaoh, right?");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Are you drunk?");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("This mountain range is our home. Too bad we have to share it with the Marid. That will change, though. And pretty soon, believe me.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("I like the desert. Just ruins and sand. And no human scum to be seen. The Kha'labal is a foretaste of what the djinn will do to the whole of Tibia!");
      continue;
    }
    if(this.matches(input, "war")) {
      this.say("I don't know why I am stuck here! I should be at the front, killing Marid and humans. Well, perhaps I will kill you...");
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.say("General Baa'leal is our commander-in-chief of all his minions. He is as tough as an ancient scarab's buttocks and as sly a sand weasel.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("I am not used to the sight of blueskins here in Mal'ouquah, and it does not make me too happy to see one. I am keeping an eye on this guy, and if I should ever find that he is playing games with us I will personally break his neck!");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("The old wizard is dangerous, but he will get what he deserves sooner or later.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("I am not taking a nap! I am on duty!");
      continue;
    }

  }

}

NPCScript.prototype.gateState = function*({ player }) {

  /*
   * NPCScript.gateState
   * Only a human who refuses to leave is asked to fight the Marid
   */

  if((yield) !== "no") {
    this.say("Of course. Then don't waste my time and shove off.");
    return;
  }

  if(DJINN_WAR.serves(player, FACTION.MARID)) {
    this.say("Who do you think you are? A Marid? Shove off, moron.");
    return;
  }

  this.sayAll([
    "Of cour... Huh!? No!? I can't believe it! ...",
    "You... you got some nerves... Hmm. ...",
    "Maybe we have some use for someone like you. Would you be interested in working for us. Helping to fight the Marid?"
  ]);
  return this.joinState;

}

NPCScript.prototype.joinState = function*() {

  /*
   * NPCScript.joinState
   * Asks a willing human to pledge loyalty to Malor
   */

  if(!this.isConfirmation(yield)) {
    this.say("Of course. Then don't waste my time and shove off.");
    return;
  }

  this.say("So you pledge loyalty to king Malor and you are willing to never ever set foot on Marids' territory, unless you want to kill them? Yes?");
  return this.pledgeState;

}

NPCScript.prototype.pledgeState = function*({ player }) {

  /*
   * NPCScript.pledgeState
   * Swears the player to the Efreet and sends them to Baa'leal
   */

  if(!this.isConfirmation(yield)) {
    this.say("Of course. Then don't waste my time and shove off.");
    return;
  }

  DJINN_WAR.join(player, FACTION.EFREET);
  return this.dismiss([
    "Well then - welcome to Mal'ouquah. ...",
    "Go now to general Baa'leal and don't forget to greet him correctly! ...",
    "And don't touch anything!"
  ]);

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Scoffs at a player who walked away
   */

  this.say("Why did you waste my time?");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Scoffs at a player who walked away
   */

  this.say("Why did you waste my time?");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Answers a waiting human by what they know of the djinn
   */

  let standing = DJINN_WAR.getStanding(player);

  if(standing === FACTION.EFREET) {
    this.say(`${player.getName()} again. You have to wait.`);
  } else if(standing > 0) {
    this.say(`Oh no! More of you humans! I'm busy, ${player.getName()}, so you better hold your tongue until I have time for you.`);
  } else {
    this.say("Hmmm? Is this human trying to say something? I don't think so.");
  }

}

export { NPCScript };
