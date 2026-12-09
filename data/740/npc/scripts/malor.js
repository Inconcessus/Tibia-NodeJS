import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION, LAMP, MISSION, TEAR } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "djinn", [
    "We are strong and proud. One day we will take our rightful place on the throne of creation, and your vulgar race will either serve us or perish. ...",
    "Nothing personal, human. It is a natural process. And you humans will find that the djinn can be just masters."
  ] ],
  [ "daraman", [
    "Of all human liars and schemers he was the worst. This self-styled prophet single-handedly managed to disunite my race and to spark a bloody civil war. ...",
    "If somebody fulfilled a wish for me for a change I would bring him back to life and make him pay."
  ] ],
  [ "orc king", [
    "Ah yes. My good old friend the foolish orc. He has rendered me a great service, you know? He released me from that accursed lamp! ...",
    "In return I have fulfilled three wishes for him, but somehow I can't help the feeling that he is not wonderfully happy about the way things have turned out."
  ] ],
  [ "gods", [
    "Are not the creators reflected in their creations? Look around! What do you see? There is nothing but cowardice and treachery in the world of humans. ...",
    "How low the gods must be who made them. I have no respect for them."
  ] ],
  [ "melchior", [
    "Melchior! Hah, that fool! Is he still alive? I never thought the old wretch would make it after I gave him my special treatment and sent him out into the Kha'labal. ...",
    "Amazing, really. It has often occurred to me how much humans resemble rats - they are just as hard to kill!"
  ] ],
  [ "baa'leal", [
    "I suppose you have met Baa'leal already? The fact that you have survived that encounter shows that you are surprisingly strong for a human. ...",
    "I almost feel some respect for you... Well, almost."
  ] ],
  [ "fa'hradin", [
    "Fa'hradin is Gabel's lieutenant. I have known him for a long time, and I have always respected him. ...",
    "Unfortunately he chose the wrong side when the time to chose sides came. I have not given up hope of winning him over for some reason, but if I meet him on the battlefield I will not hesitate to kill him myself."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Malor's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Efreet
   */

  if(!DJINN_WAR.serves(player, FACTION.EFREET)) {
    return null;
  }

  this.say(`Greetings, human ${player.getName()}. My patience with your kind is limited, so speak quickly and choose your words well.`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Dismisses the player with a promise to remember those who served him
   */

  this.say("Farewell, human. When I have taken my rightful place I shall remember those who served me well. Even if they are only humans.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The Efreet leader, who hands out the final lamp mission once Alesar has the tear of Daraman
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    let tear = DJINN_WAR.getMission(player, MISSION.EFREET_TEAR);
    let lamp = DJINN_WAR.getMission(player, MISSION.EFREET_LAMP);

    if(this.matches(input, "name")) {
      this.sayAll([
        "Is it true you don't know who I am? Well, then listen. My name is Malor. ...",
        "You should better memorise that name because you are bound to hear it more often in future."
      ]);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the true leader of all djinn - perhaps not by birth, but certainly by merit. One day all djinn will come to recognise that I alone deserve to be king.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("That fool. He thought he'd got rid of me for good. But I'm back, and this time I will finish what I have begun. That weak-willed wimp has held on to power far too long.");
      continue;
    }
    if(this.matches(input, "permission")) {
      if(lamp < LAMP.COMPLETE) {
        this.say("I have no reason to give you my permission to trade with Alesar or Yaman.");
      } else {
        this.say(`You are welcome to trade with Alesar and Yaman whenever you want to, ${player.getName()}!`);
      }
      continue;
    }
    if(this.matches(input, "alesar")) {
      if(tear === TEAR.COMPLETE && lamp === LAMP.NOT_STARTED) {
        this.offerMission();
        return this.finalMissionState;
      }

      this.say("Oh yes, Alesar! I bet Gabel went mad when he learnt that Alesar switched sides. If only I had been there to watch his face.");
      continue;
    }
    if(this.matches(input, "work") || this.matches(input, "mission")) {
      if(tear < TEAR.COMPLETE) {
        this.sayAll([
          "So you would like to fight for us. Hmm. ...",
          "You show true courage, human, but I will not accept your offer at this point of time."
        ]);
      } else if(lamp === LAMP.NOT_STARTED) {
        this.offerMission();
        return this.finalMissionState;
      } else if(lamp === LAMP.SEARCHING) {
        this.say("You haven't finished your final mission yet. Shall I explain it again to you?");
        return this.finalMissionState;
      } else if(lamp === LAMP.PLACED) {
        this.say("Have you found Fa'hradin's lamp and placed it in Malor's personal chambers? ");
        return this.completionState;
      }
      continue;
    }
    if(this.matches(input, "lamp")) {
      if(lamp === LAMP.SEARCHING) {
        this.say("You haven't finished your final mission yet. Shall I explain it again to you?");
        return this.finalMissionState;
      }

      if(lamp === LAMP.PLACED) {
        this.say("Have you found Fa'hradin's lamp and placed it in Malor's personal chambers? ");
        return this.completionState;
      }

      this.say("We djinn use them to sleep.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I may not have reached my goal yet, but neither has that accursed Gabel. As long as the Marid and Efreet are disunited neither of us can call himself the king of all djinn.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("We are djinn! The true djinn! Those who have not let themselves be fooled by the silver-tongued blathering of that perfidious snake called Daraman.");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("The so-called Marid have forgotten what it is like to be djinn! They are weak!");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("That is me. I was away for a long time, but now I am back with a vengeance.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("Your race is weak, but incurably treacherous. I will never forgive humanity the fact that it was one of your kind who spread the seed of dissent among the djinn.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("Do you like this place? I have built Mal'ouquah as a home for those among my kind who did not fall for Daraman's sugar covered lies. From here I shall rule the world when the time has come.");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("Ashta'daramai is the fortress of our sworn enemies, the oh so powerful Marid. The day will come when I see its smouldering walls collapse.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Our father. He made us a race of masters, not of servants. We will live to fulfill his promise or die trying.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world of Tibia is ours by right. I will not rest until we have conquered it.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("Darashia is a very rich city. Once this war is won I will drop by at the Caliph's palace and pay my respects, if you know what I mean.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Scarabs are ancient creatures, which is why I respect them. But I will never allow any of these critters to undermine the foundations of my fortress.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I hear the humans have built impressive cities on the great continent. It looks like many things have changed while I was caught in that stupid lamp.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Even though it always was a human settlement I have always had a soft spot for the place. I am even thinking about making it my capital once I have taken over the world.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("I have heard that pompous pharaoh believes himself to be some sort of deity. That pathetic bonehead a god? Don't make me laugh!");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Ascension? That does ring a bell. Isn't that an element of the pharaoh's doctrines.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Another one of that loony pharaoh's bright ideas. Nothing but nonsense and balderdash.");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("They say the Kha'zeel mountains have been made by gods. If that is true they must have left long ago, because I have lived here for eons, and I have never met one of them.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("Kha'labal. I do not like that desert. Looking at it brings up bad memories.");
      continue;
    }
    if(this.matches(input, "war")) {
      this.say("Gabel and Fa'hradin thought the war was over when they managed to trap me in that accursed lamp. But they have been a bit rash. After all those years I'm still here, and my thirst for revenge is stronger than ever!");
      continue;
    }

  }

}

NPCScript.prototype.offerMission = function() {

  /*
   * NPCScript.offerMission
   * Asks whether the player is prepared for the final mission
   */

  this.sayAll([
    "I guess this is the first time I entrust a human with a mission. And such an important mission, too. But well, we live in hard times, and I am a bit short of adequate staff. ...",
    "Besides, Baa'leal told me you have distinguished yourself well in previous missions, so I think you might be the right person for the job. ...",
    "But think carefully, human, for this mission will bring you close to certain death. Are you prepared to embark on this mission?"
  ]);

}

NPCScript.prototype.finalMissionState = function*({ player }) {

  /*
   * NPCScript.finalMissionState
   * Sends the player after Fa'hradin's lamp to swap it into Gabel's chambers
   */

  if(!this.isConfirmation(yield)) {
    this.say("Your choice.");
    return this.baseState;
  }

  this.sayAll([
    "Well, listen. We are trying to acquire the ultimate weapon to defeat Gabel: Fa'hradin's lamp! ...",
    "At the moment it is still in the possession of that good old friend of mine, the Orc King, who kindly released me from it. ...",
    "However, for some reason he is not as friendly as he used to be. You better watch out, human, because I don't think you will get the lamp without a fight. ...",
    "Once you have found the lamp you must enter Ashta'daramai again. Sneak into Gabel's personal chambers and exchange his sleeping lamp with Fa'hradin's lamp! ...",
    "If you succeed, the war could be over one night later!"
  ]);
  DJINN_WAR.setMission(player, MISSION.EFREET_LAMP, LAMP.SEARCHING);
  return this.baseState;

}

NPCScript.prototype.completionState = function*({ player }) {

  /*
   * NPCScript.completionState
   * Rewards the placed lamp with the permission to trade with Alesar and Yaman
   */

  if(!this.isConfirmation(yield)) {
    this.say("Just do it!");
    return this.baseState;
  }

  DJINN_WAR.setMission(player, MISSION.EFREET_LAMP, LAMP.COMPLETE);
  return this.dismiss([
    "Well well, human. So you really have made it - you have smuggled the modified lamp into Gabel's bedroom! ...",
    "I never thought I would say this to a human, but I must confess I am impressed. ...",
    "Perhaps I have underestimated you and your kind after all. ...",
    "I guess I will take this as a lesson to keep in mind when I meet you on the battlefield. ...",
    "But that's in the future. For now, I will confine myself to give you the permission to trade with my people whenever you want to. ...",
    "Farewell, human!"
  ]);

}

NPCScript.prototype.onIdle = function() {

  /*
   * NPCScript.onIdle
   * Dismisses a player who walked away
   */

  this.say("Farewell, human.");

}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;
NPCScript.prototype.onBusy = function() {

  /*
   * NPCScript.onBusy
   * Tells a waiting player he is talking to somebody else
   */

  this.say("It might have escaped your limited human perception, but I am already talking to somebody else.");

}

export { NPCScript };
