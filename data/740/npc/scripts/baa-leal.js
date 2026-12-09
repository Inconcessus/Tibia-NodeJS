import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";
import { DJINN_WAR, FACTION, MISSION, SIMPLE_STAGE, THIEF } from "#data/player-storage/quests/djinn-war.js";

const ITEM_ID = Object.freeze({ PLATINUM_COIN: 2152 });

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Baa'Leal's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player, input) {

  /*
   * NPCScript.onFocus
   * Spares a first-time human who speaks the word of greeting and burns the rest; later only greets the Efreet
   */

  let contact = DJINN_WAR.getMission(player, MISSION.BAA_LEAL_CONTACT);

  if(contact === SIMPLE_STAGE.NOT_STARTED) {
    DJINN_WAR.setMission(player, MISSION.BAA_LEAL_CONTACT, SIMPLE_STAGE.STARTED);

    // Only the djinn word of greeting spares a human on first contact; anyone else is met with fire
    if(this.matches(input, "djanni'hah")) {
      this.say(`You know the code human! Very well then... What do you want, ${player.getName()}?`);
      return;
    }

    this.say("A human! TAKE THIS!");
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONAREA);
    gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.YELLOW_RINGS);
    this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 4, 9000));
    return null;
  }

  if(DJINN_WAR.serves(player, FACTION.EFREET)) {
    this.say(`You are still alive, ${player.getName()}? Well, what do you want?`);
    return;
  }

  return null;

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Dismisses the player like a soldier
   */

  this.say("Stand down, soldier!");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Malor's general, who sends Ubaid's recruits after the thief of the Efreet supplies
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "name") || this.matches(input, "general")) {
      this.say("I'm general Baa'leal. What do you want in Mal'ouquah?");
      continue;
    }
    if(this.matches(input, "job")) {
      this.sayAll([
        "I am commander-in-chief of the armed forces of the UDLA, all branches of service. ...",
        "Hence I'm responsible for all operations in the enemy's territory."
      ]);
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("We are a race of warriors! We Efreets are destined to rule and to conquer.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("We are the true djinn! We do not live in denial of our true nature like those damn liberals, the Marid.");
      continue;
    }
    if(this.matches(input, "war")) {
      this.sayAll([
        "War is the father of things, and I live and breathe it. Ok, it's a tad bit silly that we are forced to fight against our own kind, but as a good soldier I will do my duty! <salutes> ...",
        "And if I hear anybody talking about 'peace' he will be court-martialled and summarily executed! Or vice versa!"
      ]);
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("Nothing but a bunch of mealy-mouthed, mollycoddled wimps and milksops the lot of them. They may be superior in numbers, but we will win anyway because of our superior strategic thinking.");
      continue;
    }
    let thief = DJINN_WAR.getMission(player, MISSION.EFREET_THIEF);

    if(this.matches(input, "ubaid") || this.matches(input, "work")) {
      if(thief === THIEF.NOT_STARTED) {
        this.say("Ubaid told you to speak with me? Hmmm... maybe there is something you could help us with. Are you interested, human?");
        return this.missionOfferState;
      }
    }
    if(this.matches(input, "operation") || this.matches(input, "mission")) {
      if(thief === THIEF.NOT_STARTED) {
        this.sayAll([
          "Each mission and operation is a crucial step towards our victory! ...",
          "Now that we speak of it ...",
          "Since you are no djinn, there is something you could help us with. Are you interested, human?"
        ]);
        return this.missionOfferState;
      }

      if(thief === THIEF.COMPLETE) {
        this.say("Did you already talk to Alesar? He has another mission for you!");
        continue;
      }
    }
    if(this.matches(input, "operation") || this.matches(input, "mission") || this.matches(input, "work") || this.matches(input, "thief")) {
      if(thief > THIEF.NOT_STARTED && thief < THIEF.COMPLETE) {
        this.say("Did you find the thief of our supplies?");
        return this.foundThiefState;
      }
    }
    if(this.matches(input, "baa", "leal")) {
      this.say("That is GENERAL Baa'leal for you, human.");
      continue;
    }
    if(this.matches(input, "udla")) {
      this.sayAll([
        "Yes. The United Djinn Liberation Army. ...",
        "The title has been given to our valiant armed forces in order to stress both the revolutionary focus of our agenda and the universalist nature of our political approach. ...",
        "Don't ask me what that means. Wasn't my idea."
      ]);
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("At the moment Mal'ouquah is our headquarter. However, I am already working on a cunning plan to move our base of operations deep into the enemy's territory.");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("Ashta'daramai is the enemy's base of operations. I am looking forward to the moment when we raise our flag there!");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("He is weak. Much too weak to be our leader.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The UDLA does not serve a king because there isn't any. Of course, that is bound to change.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("Hail to our great leader!");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("No offence, but your race is weak. You lack both the physical strength and the true warrior spirit. And worst of all, you have no strategic thinking.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("I understand he created us. Must have been a great general.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It is our mission to achieve total and decisive dominion of this world within two years. Well perhaps ... three. Always be realistic, that's what I say.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.sayAll([
        "Damn that liberal peacenik, that treacherous mealy-mouthed double-faced good-for-nothing surrender monkey! ...",
        "He has infected this proud people's minds with his peace-for-all blabber."
      ]);
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.sayAll([
        "The humans living in the northern deserts used to be nomads. Even though they are just humans they used to be respectable fighters. ...",
        "However, now they are living in this city they have grown fat and decadent. They will be easy prey."
      ]);
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Impressive animals. I have this idea of training them as battle steeds. Imagine this: Djinns mounted on scarabs! With a battalion of those I would crush the enemy in the blink of an eye!");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("They say the humans have built some big cities over there. I am looking forward to see them burn.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.sayAll([
        "That old city has some impressive defensive structures. But I swear I will bring it down one day... I have a cunning plan already! ...",
        "I am thinking of a huge wooden camel."
      ]);
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("Ankrahmun's pharaoh apparently believes himself to be some sort of god. Ah well. A solid blow with my scimitar will bring him back to earth soon enough!");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("I suppose the palace is where the pharaoh resides. I have a distinct feeling I shall see it burn rather soon.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Apparently, ascension is what the followers of the pharaoh are after. No idea what exactly that is, though.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Spare me that pseudo-theological hogwash.");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("It was an excellent idea to build our headquarter in the mountains of kha'zeel. Easy to defend, you know. Too bad the enemy had the same idea.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("Kha'labal? Yes, it was me who devastated it. Couldn't leave it to the enemy, you see? We had to destroy it in order to save it!");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("Melchior! I remember that greedy little civilian. I would have court-martialled him, but I suppose it is just as well the way it is.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("Ah yes, Alesar! Excellent smith, that man!");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("He is Gabel's lieutenant and confidant. He is a powerful wizard, one has to admit that - and that's the only reason he is still alive. Without all his magical mumbo jumbo we would have long since won this war.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("We sleep in those lamps. I like them - they are small and functional. We do not need cozy beds and fluffy duvets like decadent humans.");
      continue;
    }

  }

}

NPCScript.prototype.missionOfferState = function*({ player }) {

  /*
   * NPCScript.missionOfferState
   * Sends the player to Thais to find the thief
   */

  if(!this.isConfirmation(yield)) {
    this.say("After all, you're just a human.");
    return this.baseState;
  }

  this.sayAll([
    "Well ... All right. You may only be a human, but you do seem to have the right spirit. ...",
    "Listen! Since our base of operations is set in this isolated spot we depend on supplies from outside. These supplies are crucial for us to win the war. ...",
    "Unfortunately, it has happened that some of our supplies have disappeared on their way to this fortress. At first we thought it was the Marid, but intelligence reports suggest a different explanation. ...",
    "We now believe that a human was behind the theft! ...",
    "His identity is still unknown but we have been told that the thief fled to the human settlement called Thais. I want you to find him and report back to me. Nobody messes with the Efreet and lives to tell the tale! ...",
    "Now go! Travel to the southern city Thais! Keep your eyes open and look around for something that might give you a clue!"
  ]);
  DJINN_WAR.setMission(player, MISSION.EFREET_THIEF, THIEF.SEARCHING);
  return this.baseState;

}

NPCScript.prototype.foundThiefState = function*() {

  /*
   * NPCScript.foundThiefState
   * Asks for the thief's name
   */

  if(!this.isConfirmation(yield)) {
    this.say("Then go to Thais and search for him! Look for something that might give you a clue!");
    return this.baseState;
  }

  this.say("Finally! What is his name then?");
  return this.thiefNameState;

}

NPCScript.prototype.thiefNameState = function*({ player }) {

  /*
   * NPCScript.thiefNameState
   * Rewards Partos's name with six platinum coins and sends the player on to Alesar
   */

  if((yield) !== "partos" || DJINN_WAR.getMission(player, MISSION.EFREET_THIEF) !== THIEF.FOUND) {
    this.say("Hmmm... I don't think so. Return to Thais and continue your search!");
    return this.baseState;
  }

  this.sayAll([
    "You found the thief! Excellent work, soldier! You are doing well - for a human, that is. Here - take this as a reward. ...",
    "Since you have proven to be a capable soldier, we have another mission for you. ...",
    "If you are interested go to Alesar and ask him about it."
  ]);
  gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.PLATINUM_COIN, 6);
  DJINN_WAR.setMission(player, MISSION.EFREET_THIEF, THIEF.COMPLETE);
  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Hails Malor after a player who walked away
   */

  this.say("Hail Malor!");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Hails Malor after a player who walked away
   */

  this.say("Hail Malor!");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Scolds a waiting Efreet recruit for lacking discipline
   */

  if(DJINN_WAR.serves(player, FACTION.EFREET)) {
    this.say(`Can't you see I am already talking to somebody here, ${player.getName()}? You civilians don't understand the concept of discipline at all, do you!`);
  }

}

export { NPCScript };
