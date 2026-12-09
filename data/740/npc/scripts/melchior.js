import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "djinn", [
    "The djinns are a wondrous race. Swift and strong they are and larger, much larger than any man. ...",
    "And yet, djinns fit into tiny lamps, for they are but half solid creatures who can change into mist whenever they want to! It is as though they lived between the worlds, travelling hither and thither as they please. ...",
    "Little is known about their origin, but legend has it Zathroth himself, the dark master of magic, created them to some unknown evil purpose. ...",
    "But they are not evil, and perhaps that is why Zathroth eventually abandoned them! Djinns have independent minds and souls just like humans, and just like us they are forlorn creatures struggling to find their place in creation. ...",
    "They have fought a bitter, bitter war between themselves over this, a cataclysmic war that led them to the brink of self-destruction. ...",
    "Today they are few and far between, but they are still divided into two warring fractions, the gentle Marid and the cruel Efreet, and neither side will rest until the other is utterly defeated. ...",
    "If you ever meet a djinn make sure to say the word of greeting immediately. Otherwise he will simply ignore you or worse - if it is an Efreet he will kill you outright. ...",
    "And remember, once you decided to follow one group of djinns you can never switch sides, so choose well. No Efreet will ever deal with a follower of the Marid and vice versa."
  ] ],
  [ "efreet", [
    "Beware the Efreet, stranger! They hate all humans, and if they had their way all of us would be killed. If you meet one be sure to say the word of greeting immediately because otherwise you will be killed in a heartbeat. ...",
    "And do not approach them if you are a follower of the Marid - they are impossible to fool!"
  ] ],
  [ "marid", [
    "The Marid are gentle, kind-hearted djinn, or at least that is how they act towards humans. However, they are quite reclusive, too. They will not talk to human unless he says the word of greeting first. ...",
    "And do not approach them if you are a follower of the Efreet - they are impossible to fool!"
  ] ],
  [ "kha'zeel", [
    "That is the name of the huge mountain range to the west of the great desert, the Kha'labal. That's where you will find the djinns' fortresses Ashta'daramai and Mal'ouquah. ...",
    "They say it was created by the gods as a vantage point from which they used watch their creation. I think it is true. I used to travel there often, and I swear I often felt the presence of something special, something... divine."
  ] ],
  [ "kha'labal", [
    "Aaaah... The great desert. Legend has it that in ancient times it was a beautiful garden. I don't know if that is true, but I must admit I love it just the way it is. ...",
    "Travelling through that endless stretch of barren land always gave me a very special peace of mind."
  ] ],
  [ "malor", [
    "Malor is the Efreets' leader. He is perhaps not the strongest of all efreet, but his treachery and cruelty are certainly unrivalled. He was defeated a long, long time ago, but he was not killed. ...",
    "I don't know why... I have a strange feeling of foreboding whenever I hear his name."
  ] ],
  [ "scarab", [
    "Those damn scavengers! I detest them. When I was stumbling through the desert, all blind and desperate, they followed me around. ...",
    "They watched my every step, waiting for me to give up and die. But I never did. Damn vermin! You'll have to eat somebody else!"
  ] ],
  [ "alesar", [
    "I know that name. He is a Marid. This djinn is one of the best smiths ever to live. You should see the scimitars he makes - hard as titanium yet light as a desert breeze. ...",
    "I kept on trying to get the Marid to sell one to me, but they never did. Too bad - I could have made a fortune."
  ] ],
  [ "bo'ques", [
    "He is a cook - a djinn cook. A weird guy. Always used to ask me to procure some strange kind of ingredient or other for him. ...",
    "He made me laugh. Can you imagine what that looks like - a djinn wearing an enormous chef hat?"
  ] ],
  [ "ankrahmun", [
    "I hate this city. Period. I would never have come here, but I haven't had much of a choice. The caravan that picked me up in the Kha'zeel was headed for this place, and I was glad enough they brought me here. ...",
    "But now I really wish I could leave. <whispers> These people and their ruler give me the creeps!"
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Melchior's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Greets the player by the sound of their voice
   */

  if(player.getSex().isFemale()) {
    this.say(`Welcome, ${player.getName()}! The lovely sound of your voice shines like a beam of light through my solitary darkness!`);
  } else {
    this.say(`Greetings, ${player.getName()}. I do not see your face, but I can read a thousand things in your voice!`);
  }

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Wishes the player a safe journey
   */

  this.say("Farewell, stranger. May Uman the Wise guide your steps in this treacherous land.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The blind trader who teaches humans the djinn word of greeting
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "fate") || this.matches(input, "story")) {
      this.say("Fate played a cruel trick on old Melchior. If you want me to, I can tell you my story - talking about one's grievances does help to ease the pain. So - would you like to hear my story?");
      return this.storyState;
    }
    if(this.matches(input, "old", "pharaoh")) {
      this.say("The old pharaoh? I keep on hearing rumours about him, but I do not know if they are true.");
      return this.pharaohState;
    }
    if(this.matches(input, "greeting") || this.matches(input, "word")) {
      if(DJINN_WAR.getStanding(player) < FACTION.MARID) {
        this.sayAll([
          "The djinns have an ancient code of honour. This code includes a special concept of hospitality. Anybody who utters the word of greeting must not be attacked even if he is an enemy. Well, at least that is what the code says. ...",
          "I have found out, though, that this does not work at all times. There is no point to say the word of greeting to an enraged djinn. ...",
          "I can tell you the word of greeting if you're interested. It is DJANNI'HAH. Remember this word well, stranger. It might save your life one day. ...",
          "And keep in mind that you must choose sides in this conflict. You can only follow the Efreet or the Marid - once you have made your choice there is no way back. I know from experience that djinn do not tolerate double-crossing."
        ]);
      }
      continue;
    }
    if(this.matches(input, "djanni", "hah")) {
      if(DJINN_WAR.getStanding(player) < FACTION.MARID) {
        this.say("You know the traditional djinn word of greeting DJANNI'HAH. Use it wisely!");
        DJINN_WAR.learnGreeting(player);
      }
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My late father, may he rest in peace, chose to call me Melchior.");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("That is my name.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a poor beggar. I try to make a meagre living here since a cruel fate has left me a blind man.");
      continue;
    }
    if(this.matches(input, "blind")) {
      this.say("Yes, I am. I was not born that way, but a cruel fate caused me to lose my eyesight.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("That is the Efreet's gloomy fortress, home of Malor, hidden high up in the Kha'zeel mountains. I used to go there often. Don't make the same mistake, stranger! I would love to think there is somebody who profited from the lesson I had to learn!");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("Aah yes - the Marids' fortress. Perched high on the Kha'zeel, it is a marvel to behold. They say Gabel built it on the ruins of his original palace.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("He is the leader of the Marid! I have never met him myself, but everybody was full of praise for him back at Ashta'daramai. The legend has it that it was him who introduced the djinns to wise Daraman's teachings.");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("I know that name. He is a Marid, right? I have met him once. He seemed pretty important.");
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.say("Cursed be that djinn! It was him who blinded me, and I bet casting me out into the Kha'labal was his idea, too. Believe me, I would try to kill him if only I could.");
      continue;
    }
    if(this.matches(input, "haroun")) {
      this.say("A Marid trader. I have often had dealings with him. He drove me mad because he never accepted any haggling, but then he never ever tried to trick me. He was not really a trader at heart, I suppose. He was more of a monk or maybe a preacher.");
      continue;
    }
    if(this.matches(input, "bas", "saam")) {
      this.say("Yes, I know him. He is an Efreet trader. I met him often during my travels, and even though there was no real sympathy we had a certain mutual respect for each other. But all that changed when he found out I had dealings with the Marid.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia is such a beautiful place. I would give it all if I could see it again.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman was a holy man, a true prophet. He showed us how we can master grief and affliction through dignity and brotherliness. It is a shame I only came to fully appreciate his teachings when fate had cast me into darkness.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("<Sighs> Aah yes... Darashia. I would give anything if I could see it again.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I have never been to cities on other continents. And I suppose now I never will. I would be glad enough to leave this place.");
      continue;
    }
    if(this.matches(input, "pharaoh") || this.matches(input, "ruler")) {
      this.say("The pharaoh? He is always in the palace, so I have heard only rumors about him. But I know one thing for sure - he is mad. End of story.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace lies to the south of the arena and to the west of the temple. Better stay clear of that place. If but half the things I have heard about it are true this palace is not a place for the living anymore.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("Ah yes, the arena. I do not really know what's going on there, because I have never seen it myself. However, I often hear strange noises from there, cheers and jeers and sometimes pityful screams.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("That temple is very old, and for centuries it used to be a place of worship and of contemplation. Now that the priests there are fanatic followers of the pharaoh this is no longer a holy place.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("The concept of ascension is central to the pharaoh's creed. I am not sure I really understand it, but apparently it has to do with transformation to undeath. Nice, isn't it?");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("Ah yes - I recognise that. According to the pharaoh that is a living being's soul.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("According to the pharaoh's teachings this is the total of a living being's memories and personal experiences.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("In the pharaoh's creed, this is what the physical body is called.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("Spare me that inane twaddle, will you? I am glad enough to be alive, thank you.");
      continue;
    }

  }

}

NPCScript.prototype.storyState = function*() {

  /*
   * NPCScript.storyState
   * Tells the story of his trade with the djinn and his blinding
   */

  if(!this.isConfirmation(yield)) {
    this.say("As you wish, stranger.");
    return this.baseState;
  }

  this.sayAll([
    "While my eyes were still of use to me I worked as a trader. I was not too successful, so I started looking for alternatives. Remembering some old nomad legends I went to explore the Kha'zeel. If only I'd never done that! ...",
    "After many days I met a weird creature - it was humanoid, but it was also much larger than any man, and it seemed to be only half-solid in a way. ...",
    "I was scared, but I remembered my grandfather's stories and I hailed the creature using the traditional djinn word of greeting. ...",
    "It worked. I managed to engage the djinn - for it was one sure enough - in a conversation. In fact, I even managed to come to an agreement with it. The djinns living there needed supplies, and I promised I would bring them some. ...",
    "A highly profitable business relationship ensued. Unfortunately, my greed grew every day, and it clouded my sense of judgement. ...",
    "Hearing that there was a second djinn fortress I travelled there. Those djinn, who called themselves the Marid, were friendly enough, and soon I traded with them as well. ...",
    "Unfortunately, it did not take the other djinn tribe, the Efreet, long to find out what I was up to. ...",
    "The Efreets' punishment was cruel: They blinded me and left me in the Kha'labal to die of thirst and exhaustion as food for the scarabs. But that was a favour I could not do them. ...",
    "I desperately struggled on and finally I was picked up by a caravan. They took me here, and now I am sort of stuck here in this city of the half-dead."
  ]);
  return this.baseState;

}

NPCScript.prototype.pharaohState = function*() {

  /*
   * NPCScript.pharaohState
   * Shares the rumour about the old pharaoh when the player asks for it
   */

  let input = yield;

  if(this.matches(input, "rumour") || this.matches(input, "rumor")) {
    this.say("<whispers> It is said his son, the present pharaoh, killed him and turned him into some ghastly undead!");
  }

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Asks a waiting player for a minute
   */

  this.say(`Only one minute more, ${player.getName()}. I shall talk to you at once.`);

}
NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Blesses a player who walked away
   */

  this.say("May the light be with you.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Blesses a player who walked away
   */

  this.say("May the light be with you.");

}

export { NPCScript };
