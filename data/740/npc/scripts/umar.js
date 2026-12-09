import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION, STANDING } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "king", [
    "Okay, let's do this again. Gabel says he isn't a king, but he acts like one, which makes him one anyway - right? ...",
    "But you know, he does not really act like one, either. I mean, he does give us orders and all that, and we obey sure enough, but it's not that we have to, I mean, technically speaking. ...",
    "I mean - I don't know what would happen if anybody would not follow his orders for a change. After all he is no longer a king, right? ...",
    "But then I don't want to be the first one to find out what happens if you disobey, so I always do as I'm told. ...",
    "Which means I do not really know whether or not he is king. <sighs> Things were so much easier when Gabel still said he was king. Matters were so much clearer then."
  ] ],
  [ "dwarf", [
    "Yes. Consider this: Dwarves live in the mountains. So do I. And just like dwarves I really like gold. But most of all, dwarves like beer. ...",
    "Isn't that amazing? I think that is more than a coincidence. You know - perhaps I am a reincarnated dwarf or something. You never know."
  ] ],
  [ "human", [
    "See. That's another problem. In the past, it was us against you - djinn against humans. But one day this guy came along, and all of a sudden things were so much more complicated. ...",
    "All of a sudden there was good djinn and evil djinn, and good humans and evil humans. Everything got so damn complicated. ...",
    "All of a sudden we did not know who to trust and who to fight. Should we join the evil djnn and battle all humans? ...",
    "Or was it smarter to ally with the good humans and to battle the bad djinn? ...",
    "Perhaps we should join nobody and fight the bad humans? So many choices."
  ] ],
  [ "zathroth", [
    "Zathroth is not very popular among the djinn because it is said that he abandoned us even though he was our creator. Legend has it that we failed to meet his expectations. ...",
    "Fa'hradin once said that all djinn are oedipally traumatised because of this, but I have no idea what he is talking about."
  ] ],
  [ "kha'labal", [
    "Ah yes - the desert. I still remember how beautiful that land was back in the days before the war. ...",
    "A land full of song and bliss it was - a veritable paradise. Fa'hradin once said its destruction was a supreme example of the transitoriness of all things mortal. ...",
    "I am not sure I agree because I don't know what 'transitoriness' means."
  ] ],
  [ "melchior", [
    "That name rings a bell. A trader from Ankrahmun... or was it Darashia? I remember him and his mule. He used to come up here quite often to do business with Haroun. ...",
    "Lately I haven't seen him around, though. I think last time he came here was about 20 years ago."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Umar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player, input) {

  /*
   * NPCScript.onFocus
   * Welcomes the Marid, lets in a human who knows the word of greeting and laughs off the rest
   */

  let standing = DJINN_WAR.getStanding(player);

  // Sworn Marid are welcomed whatever tongue they use
  if(standing === FACTION.MARID) {
    this.say(`${player.getName()}! How's it going these days?`);
    return;
  }

  // The common tongue turns any non-Marid away
  if(!this.matches(input, "djanni'hah")) {
    return this.dismiss([
      `Whoa! A human! This is no place for you, ${player.getName()}. ...`,
      "Go and play somewhere else."
    ]);
  }

  // A stranger who parrots the word without having earned it is laughed off
  if(standing === STANDING.NONE) {
    return this.dismiss([
      "Hahahaha! ...",
      `${player.getName()}, that almost sounded like the word of greeting. Humans - cute they are!`
    ]);
  }

  // Knows the word - learned it, or serves the Efreet - so he lets it in and reports it
  this.sayAll([
    `Whoa? You know the word! Amazing, ${player.getName()}! ...`,
    "I should go and tell Fa'hradin. ...",
    `Well. Why are you here anyway, ${player.getName()}?`
  ]);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Salutes the player on leaving
   */

  this.say("<salutes>Aaaa -tention!.");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The gatekeeper of Ashta'daramai, who swears humans to the Marid
   */

  while(true) {
    let input = yield;

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    if(this.matches(input, "gate")) {
      if(DJINN_WAR.serves(player, FACTION.MARID)) {
        this.say("You allready have the permission to enter Ashta'daramai.");
      } else {
        this.say("On the orders of king Gabel, who technically is no real king, only Marid may enter Ashta'daramai.");
      }
      continue;
    }
    if(this.matches(input, "pass") || this.matches(input, "door") || this.matches(input, "enter") || this.matches(input, "join") || this.matches(input, "follow")) {
      if(DJINN_WAR.serves(player, FACTION.MARID)) {
        this.say("You allready have the permission to enter Ashta'daramai.");
        continue;
      }

      this.sayAll([
        "If you want to enter our fortress you have to become one of us and fight the Efreet. ...",
        "So, are you willing to do so?"
      ]);
      return this.joinState;
    }
    if(this.matches(input, "name")) {
      this.say("I am Umar. Pleased to meet you!");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the gatekeeper of Ashta'daramai. That's what Gabel told me to do. You know - keeping the courtyard clean, getting rid of salesmen, keeping Efreet scum out... that kind of thing. But in my spare time I work as a part-time philosopher.");
      continue;
    }
    if(this.matches(input, "philosopher")) {
      this.say("Yes. Comes with the job. You see - here I am, sitting on the same chair all day and staring at the same blank wall. So what happens is that my mind starts wandering. And, you know, I start thinking. You know - about all kinds of things.");
      continue;
    }
    if(this.matches(input, "things")) {
      this.say("Yes. About the world and the gods and all that. And about girls. Yes, about girls, mostly.");
      continue;
    }
    if(this.matches(input, "girls")) {
      this.say("You did not know there are female djinns, did you? That's because they are quite rare. They are the greatest treasures of our race, and we guard them jealously.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("He is our king and leader. Well, he isn't a king, you know. I mean, from a technical point of view he is, but he does not wear a crown or anything, and he says he isn't one, so even though he is one he isn't. Right?");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("Well, I am a djinn, but only as far as my physical aspect is concerned. As far as my way of thinking is concerned I think I might actually be somebody else. You now - not even a djinn. In fact, I think I might be a dwarf.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("I have thought long and hard about this and I have come to the conclusion that all Efreet are scum.");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("This place is the Marids' safe haven. No enemy has ever managed to take this fortress by assault, and we will see to it that it stays this way.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("That is the Efreets fortress. I have never seen it, but I'm sure it can't compare to this place.");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("That's us. I suppose we are the good guys in this war. Although good is relative, of course. So let's say, we are relatively good. Depends on the point of view, really.");
      continue;
    }
    if(this.matches(input, "war")) {
      this.say("We had thought the war was over for good when Malor was finally imprisoned. That little creep is as obstinate as... as... well, as a really obstinate djinn.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("Malor is evil. I mean - really evil. Things used to be much better when he was still locked away in that lamp.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "world")) {
      this.say("Tibia is a beautiful world. Not that I see much of it, staring at this wall night and day.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("I have not made my mind up what to think about the gods yet. I am still struggling with Daraman's teachings.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman has changed our lives. I mean, we were not stupid or anything before he came, but still it was different. Fa'hradin says that while Zathroth made us intelligent, Daraman made us think.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("They say Darashia is a beautiful human city somewhere to the north. I would really love to see it, but I can't abandon my post.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I understand the humans have founded some beautiful cities. I would like to see them, but as long as I have to stay here that won't happen. Which means I will not go anywhere as long as the war goes on.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("I was there, long ago. We had a garrison based in Ankrahmun during the early phases of the war. That was before the whole plains of the Kha'labal were set on fire.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("I don't care whether or not they are special animals. None of that creeping vermin will enter Ashta'daramai as long as I am here!");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("They say the new pharaoh is mad!");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("I remember the palace. It was a beautiful place. Ah... those were happy days.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("In these heretic times the priests at Ankrahmun's temple are devoted to the teachings of that pompous pharaoh.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Apparently that is what the followers of the pharaoh are striving for. It has to do with that pharaoh's teachings.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("That's just some heretic drivel. Don't ask me about it.");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("When I look up from my wall, what do I see? Huge, forbidding mountains! No wonder I feel claustrophobic.");
      continue;
    }
    if(this.matches(input, "djema")) {
      this.say("You know her? She's a human like you. I like her lots because she often comes down here for a chat. Nobody else around here does that.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("That fat old cook. I like his food, but I find him a bit boring. Food and cooking is all he ever talks about.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.say("Ah. That guy. He was one of us, a Marid, but he left long ago. I have no idea why. Rumours and hearsay is all I ever get.");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("Fa'hradin is a powerful wizard and the smartest djinn I know. I love talking to him because there is so much he can teach me, but he rarely has time for me.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("Djinns sleep in lamps. I don't know what is so special about that.");
      continue;
    }

  }

}

NPCScript.prototype.joinState = function*({ player }) {

  /*
   * NPCScript.joinState
   * Asks a willing human to confirm their pledge, turning away anyone sworn to the Efreet
   */

  if(!this.isConfirmation(yield)) {
    this.say("This isn't your war anyway, human.");
    return this.baseState;
  }

  if(DJINN_WAR.serves(player, FACTION.EFREET)) {
    this.say("I don't believe you! You better go now.");
    return;
  }

  this.say("Are you sure? You pledge loyalty to king Gabel, who is... you know. And you are willing to never ever set foot on Efreets' territory, unless you want to kill them? Yes?");
  return this.pledgeState;

}

NPCScript.prototype.pledgeState = function*({ player }) {

  /*
   * NPCScript.pledgeState
   * Swears the player to the Marid
   */

  if(!this.isConfirmation(yield)) {
    this.say("This isn't your war anyway, human.");
    return this.baseState;
  }

  this.sayAll([
    "Oh. Ok. Welcome then. You may pass. ...",
    "And don't forget to kill some Efreets, now and then."
  ]);
  DJINN_WAR.join(player, FACTION.MARID);
  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Goes back to work after a player walked away
   */

  this.say("Back to work.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Goes back to work after a player walked away
   */

  this.say("Back to work.");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Answers a waiting human by what they know of the djinn
   */

  let standing = DJINN_WAR.getStanding(player);

  if(standing === FACTION.MARID) {
    this.say(`Hey ${player.getName()}! Please wait a second!`);
  } else if(standing > 0) {
    this.say(`Yikes! Another human? Where did you come from? Well, ehm - if you could please wait a second, ${player.getName()}?`);
  } else {
    this.say(`That almost sounded like the word of greeting, ${player.getName()}. Humans - cute they are!`);
  }

}

export { NPCScript };
