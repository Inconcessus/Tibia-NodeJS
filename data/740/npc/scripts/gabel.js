import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, FACTION, LAMP, MISSION, SIMPLE_STAGE } from "#data/player-storage/quests/djinn-war.js";

// The answers he gives in more than one line, in the order the source speaks them
const SEQUENCES = new Map([
  [ "war", [
    "We had thought the war was over for good when Malor was finally imprisoned. And now he is free again! How could it ever come so far. ...",
    "But well - nothing is lost. I have no illusions about Malor's intentions, but I'm not afraid. We have beaten him once and we can beat him again!"
  ] ],
  [ "ashta'daramai", [
    "This place is a gift of Daraman to the djinn people. Oh, he did not build it himself, of course. It was us Marid who did it. We erected it on the place where once stood my old palace. ...",
    "Its serene majesty is a visual expression of the inner peace and light that are bestowed by the great Daraman's teachings."
  ] ],
  [ "abode", [
    "This place is a gift of Daraman to the djinn people. Oh, he did not build it himself, of course. It was us Marid who did it. We erected it on the place where once stood my old palace. ...",
    "Its serene majesty is a visual expression of the inner peace and light that are bestowed by the great Daraman's teachings."
  ] ],
  [ "orc king", [
    "The power hungry fool released Malor from his prison, and now the evil is upon us once again! He should have known better than to believe Malor's sugar covered lies. ...",
    "But what can you expect from a power-crazed, stupid-as-a-brick orc. Nothing but blockheads the lot of them"
  ] ],
  [ "human", [
    "For a long time we have despised and oppressed your kind. I still feel ashamed for the things we have done in those dark days. The gods be praised that they sent Daraman to open our eyes. ...",
    "I know that one day djinn and humans will live in peaceful co-existence."
  ] ],
  [ "djema", [
    "Poor thing. She's an orphan you know. We took her to us when she was a child, and we have never regretted it. So fresh and lively - she has really brought some life to this place. ...",
    "In a way it was an experiment, you know. A human living among djinn. I suppose it worked well, but perhaps too well. ...",
    "Now she has grown on me, and I'm loath to let her go. <sighs> Sometimes I wonder if it was right to make her live in this place after all."
  ] ],
  [ "alesar", [
    "Alesar... Alesar. You know, it pains me to even hear this name. When he left I lost both my best smith and a personal friend. I don't know what is worse. ...",
    "And the worst is, to this day I have never managed to figure out why he left. I refuse to believe that Malor could bribe him in any way. If only I knew."
  ] ],
  [ "fa'hradin", [
    "He is my trusted counsellor and friend. If you would like to help us you should talk to him. ...",
    "By the way - don't worry if his behaviour appears a bit odd sometimes. He is incurably eccentric. Always has been. I think it is a job hazard of being a wizard."
  ] ],
  [ "rata'mari", [
    "So you know about him. Hm. Since nobody else knows about him Fa'Hradin must have told you. ...",
    "I suppose he had his reasons, but I would appreciate it if you did not tell anybody about him. If Malor found about him, he would start a little rat hunt I guess."
  ] ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gabel's lightweight conversation script.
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

  this.say(`Welcome, human ${player.getName()}, to our humble abode.`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Blesses the player on leaving
   */

  this.say("Farewell, stranger. May Uman open your minds and your hearts to Daraman's wisdom!");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The Marid king, who hands out the final lamp mission once Fa'hradin has the spy report
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "fa", "hradin", "lamp")) {
      this.say("Ah yes. This lamp was his masterpiece. It was so satisfying to see that dirty little schemer fall for a ploy himself. If only he'd never come back!");
      continue;
    }

    let sequence = this.findSequence(input, SEQUENCES);

    if(sequence !== null) {
      this.sayAll(sequence);
      continue;
    }

    let report = DJINN_WAR.getMission(player, MISSION.MARID_SPY_REPORT);
    let lamp = DJINN_WAR.getMission(player, MISSION.MARID_LAMP);

    if(this.matches(input, "name")) {
      this.say("I am known as Gabel. I have borne this name for as long as I remember, and believe me - that is quite some time.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the true leader of all djinn, both in worldly and in spiritual matters.<sighs> Unfortunately, there are those among my kind who disagree.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.sayAll([
        "The accursed usurper is free! I can't believe it! To think that power-hungry cockroach is once again roaming the world! ...",
        "I could forgive him his evil schemes if he had not led my people into this tragic fratricidal war!"
      ]);
      continue;
    }
    if(this.matches(input, "permission")) {
      if(lamp < LAMP.COMPLETE) {
        this.say(`I am not yet convinced, that we can trust you, ${player.getName()}. Only trusted people are allowed to trade with Haroun and Nah'Bob.`);
      } else {
        this.say(`You are welcome to trade with Haroun and Nah'bob whenever you want to, ${player.getName()}!`);
      }
      continue;
    }
    if(this.matches(input, "work") || this.matches(input, "mission")) {
      if(report < SIMPLE_STAGE.COMPLETE) {
        this.sayAll([
          "So you would like to fight for us, don't you. Hmm. ...",
          "That is a noble resolution you have made there, human, but I'm afraid I cannot accept your generous offer at this point of time. ...",
          "Do not get me wrong, but I am not the kind of guy to send an inexperienced soldier into certain death! So you might ask around here for a more suitable mission."
        ]);
        continue;
      }
    }
    if(this.matches(input, "report") || this.matches(input, "spyreport") || this.matches(input, "work") || this.matches(input, "mission")) {
      if(report === SIMPLE_STAGE.COMPLETE && lamp === LAMP.NOT_STARTED) {
        this.sayAll([
          "Sooo. Fa'hradin has told me about your extraordinary exploit, and I must say I am impressed. ...",
          "Your fragile human form belies your courage and your fighting spirit. ...",
          "I hardly dare to ask you because you have already done so much for us, but there is a task to be done, and I cannot think of anybody else who would be better suited to fulfill it than you. ...",
          "Think carefully, human, for this mission will bring you into real danger. Are you prepared to do us that final favour?"
        ]);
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

      this.say("We djinn use them to sleep. Well, you may find it is a funny notion to sleep in a lamp, but then, for us it seems just as silly to sleep in a longish wooden construction with a fluffy mattress on top.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("I have often thought about changing this name because... Ah well <sighs>. Let us talk about more cheerful things.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("Once we were a mighty race. I like to think that one day we will return to our former glory, but as long as this tragic war is not won that is not likely to happen.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("Some call me a king, even though I do not like the title. Daraman has taught us to think little of worldly matters such as power or station in life.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman may have been just a human, but he bore in him the spark of the divine. We have paid a heavy price for following his teachings, but I have never felt any regret for my decision.");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("We, the Marid, are the true inheritors of the djinn legacy. Those errant fools who call themselves the Efreet are nothing but usurpers.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("Our fallen brethren claim they are different, but I have not given up hope yet that all djinn will be reunited one day! If only they saw the light!");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("The Mal'ouquah is the Efreets' fortress. Malor built it when it was clear that the djinns had definitely split in two fractions. I will personally raze it to the ground once we have finally won this disastrous war!");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("These majestic mountains were chosen by the gods as a vantage point from which they watched their creation.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("Ah yes - that horrid desert. I still recall how beautiful it was back in the times before the struggle it began. It was a land full of song and bliss - a veritable paradise. But look at it now. <sighs> It is such a shame.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("The name brings up painful memories. I'd rather not talk about this subject.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("For a long time I found it difficult to love them. But Daraman has opened my eyes.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world of Tibia is like a gemstone carved by the greatest of all craftsmen. It is sad that it took a human to make me realise its perfection.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("Darashia was nothing but a forlorn pool of mud last time I passed there. I hear it has now risen to great wealth and glory. Perhaps the Caliph is more open to the true creed than that dangerous fool, the pharaoh of Ankrahmun.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("The scarabs are ancient beings, as ancient as ourselves. We djinns feel a lot of respect for them.");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I have often heard of the splendid cities the humans have erected on the continent. I would like to visit them one day and send them a message of peace and friendship in the name of my people.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("I haven't seen the venerable city in a long time. I would like to visit it again, but I can't help the feeling that I would not be welcome these days.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The new pharaoh seems to hold some very eccentric ideas about life and death. I have a feeling that his so-called teachings are nothing but an ignorant perversion of the true creed.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("Stay clear of that place. I have heard bad things about it.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("In these heretic times the temple is devoted to the teachings of that pompous pharaoh. I haven't been there for a long time.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Apparently that is what the followers of the pharaoh are striving for. It has to do with his heretical teachings.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("That's just some heretic drivel. Don't ask me about it.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("My good old cook. Of all worldly temptations his food is the greatest.");
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.say("He is Malor's lieutenant and the commander-in-chief of all his minions. He is nothing without his master. Never stirred while Malor was gone.");
      continue;
    }

  }

}

NPCScript.prototype.finalMissionState = function*({ player }) {

  /*
   * NPCScript.finalMissionState
   * Sends the player after Fa'hradin's lamp to swap it into Malor's chambers
   */

  if(!this.isConfirmation(yield)) {
    this.say("As you wish.");
    return this.baseState;
  }

  this.sayAll([
    "All right. Listen! Thanks to Rata'mari's report we now know what Malor is up to: he wants to do to me what I have done to him - he wants to imprison me in Fa'hradin's lamp! ...",
    "Of course, that won't happen. Now, we know his plans. ...",
    "But I am aiming at something different. We have learnt one important thing: At this point of time, Malor does not have the lamp yet, which means it is still where he left it. We need that lamp! If we get it back we can imprison him again! ...",
    "From all we know the lamp is still in the Orc King's possession! Therefore I want to ask you to enter the well guarded halls over at Ulderek's Rock and find the lamp. ...",
    "Once you have acquired the lamp you must enter Mal'ouquah again. Sneak into Malor's personal chambers and exchange his sleeping lamp with Fa'hradin's lamp! ...",
    "If you succeed, the war could be over one night later! I and all djinn will be in your debt forever! May Daraman watch over you!"
  ]);
  DJINN_WAR.setMission(player, MISSION.MARID_LAMP, LAMP.SEARCHING);
  return this.baseState;

}

NPCScript.prototype.completionState = function*({ player }) {

  /*
   * NPCScript.completionState
   * Rewards the placed lamp with the permission to trade with Haroun and Nah'bob
   */

  if(!this.isConfirmation(yield)) {
    this.say("Don't give up! May Daraman watch over you!");
    return this.baseState;
  }

  this.sayAll([
    "Daraman shall bless you and all humans! You have done us all a huge service! Soon, this awful war will be over! ...",
    "Know, that from now on you are considered one of us and are welcome to trade with Haroun and Nah'bob whenever you want to!"
  ]);
  DJINN_WAR.setMission(player, MISSION.MARID_LAMP, LAMP.COMPLETE);
  return this.baseState;

}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Asks a waiting player for patience
   */

  this.say(`Have patience, ${player.getName()}. In this world every grain of sand has its place and its time. You may have found the place you have been looking for, but it is not yet your time.`);

}

export { NPCScript };
