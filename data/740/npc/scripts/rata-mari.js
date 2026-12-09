import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { DJINN_WAR, MISSION, SIMPLE_STAGE } from "#data/player-storage/quests/djinn-war.js";

const ITEM_ID = Object.freeze({ CHEESE: 2696, SPY_REPORT: 2345 });

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Rata'Mari's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only answers the password once Fa'hradin has sent the player
   */

  if(DJINN_WAR.getMission(player, MISSION.MARID_SPY_REPORT) === SIMPLE_STAGE.NOT_STARTED) {
    return null;
  }

  this.say(`Meep? I mean - hello! Sorry, ${player.getName()}... Being a rat has kind of grown on me.`);

}

NPCScript.prototype.onDefocus = function() {

  /*
   * NPCScript.onDefocus
   * Swears the player to secrecy
   */

  this.say("Remember - this conversation never took place!");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The Marid spy turned rat, who trades his report for a piece of cheese
   */

  while(true) {
    let input = yield;
    let stage = DJINN_WAR.getMission(player, MISSION.RATA_MARI_REPORT);

    if(this.matches(input, "name")) {
      this.say("I have many names and faces. But I suppose you can call me Rata'mari.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a spy. Now guess what I've come here for!");
      continue;
    }
    if(this.matches(input, "report")) {
      if(stage === SIMPLE_STAGE.NOT_STARTED) {
        this.sayAll([
          "You have come for the report? Great! I have been working hard on it during the last months. And nobody came to pick it up. I thought everybody had forgotten about me! ...",
          "Do you have any idea how difficult it is to hold a pen when you have claws instead of hands? ...",
          "But - you know - now I have worked so hard on this report I somehow don't want to part with it. At least not without some decent payment. ...",
          "All right - listen - I know Fa'hradin would not approve of this, but I can't help it. I need some cheese! I need it now! ...",
          "And I will not give the report to you until you get me some! Meep!"
        ]);
        DJINN_WAR.setMission(player, MISSION.RATA_MARI_REPORT, SIMPLE_STAGE.STARTED);
      } else if(stage === SIMPLE_STAGE.STARTED) {
        this.say("Ok, have you brought me the cheese, I've asked for?");
        return this.cheeseState;
      } else if(stage === SIMPLE_STAGE.COMPLETE) {
        this.say("I already gave you the report. I'm not going to write another one!");
      }
      continue;
    }
    if(this.matches(input, "cheese")) {
      if(stage === SIMPLE_STAGE.STARTED) {
        this.say("Ok, have you brought me the cheese, I've asked for?");
        return this.cheeseState;
      }
      continue;
    }
    if(this.matches(input, "rata", "mari")) {
      this.say("Shh! The walls have ears, you know!?");
      continue;
    }
    if(this.matches(input, "password") || this.matches(input, "piedpiper")) {
      this.say("'Pied Piper'. Hilarious. Fa'Hradin has a very strange sense of humour.");
      continue;
    }
    if(this.matches(input, "trade")) {
      this.say("Trade? Look at me! Do I look as if I had any pockets to stash stuff in?");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman? Well, he was a great prophet, but... look, this is not a good point of time to discuss philosophy, ok?");
      continue;
    }
    if(this.matches(input, "rat")) {
      this.say("Your power of observation is stunning. Yes, I'm a rat.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.say("So Fa'hradin turned you into a human? That's really hard, buddy. Rats, humans... what comes next?");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("That damn dabbler! 'I am going to disguise you', he said. 'Nobody will ever recognise you', he said! Now look at me! That botching fool! And I can't even bite his ankles!");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("I used to be one, too. That was before Fa'hradin had the bright idea to turn me into a flea-ridden rodent.");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("After many months of careful study I have come to the conclusion the efreet are much more different from us Marid then I thought! Their skin is green, for a start!");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.say("I haven't seen my brothers for a long time.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("I hate this place. It is cold and damp! And the local rats are real snobs!");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.sayAll([
        "I miss the place. I really feel homesick, you know? ...",
        "It makes my mouth water just to think of all the delicious cheese Bo'ques is hiding in his private larder."
      ]);
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("Gabel is our undisputed leader, even though he is too modest to brag with it. Even though Fa'hradin coordinates all military operations it is always Gabel who has the final say.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("No more kings for us! We are a democratic people now! Well, sort of.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("I have found out all kinds of things about him! He is left-handed, his favourite dish is hyena chop roasted in sandwasp honey marinade, and he has this weird habit of scratching his right ear whenever he is angry - which happens quite often, I might add.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth was the creator of our race. Which doesn't mean we like him. But too be honest, I don't think this is the time and place to discuss religious matters.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("A nice world. I think I prefer it to all others. Not that I have seen any others, of course.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("I have heard nice things about that city. I wish I had an assignment there rather than in this god-forsaken place.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("A scarab? What? Where? Hey, don't give me shock like that! Did you know they eat rats?!");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("I have heard lots about the human cities to the north. Perhaps I will be sent there one day. That would be a lovely change.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("That is the one place where I would hate to work even more. My sources there have told me the city is now controlled by some loony who thinks he is a god or something.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("They say the new pharaoh is completely out of his mind. Rumour has it that he became an undead on his own free will! I think that says it all.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace in Ankrahmun used to be renowned for its splendour and its hospitable atmosphere. Now I suppose rats are the only living creatures that are still tolerated in this place. Hang on... I hope this does not give Gabel ideas.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("I am not much into religion, but from what I know this is an important part of that foolish pharaoh's creed.");
      continue;
    }
    if(this.matches(input, "rah") || this.matches(input, "uthun") || this.matches(input, "akh")) {
      this.say("Yes... rings a bell. Has to do with Ankrahmun's pharaoh, hasn't it?");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("Gosh, these mountains! Can you imagine what they look like to somebody who is moving three inches above the floor? They are so... massive! ");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.say("The Kha'labal is a huge desert to the east. It is a cruel, inhospitable land. Not even a rat could survive there very long.");
      continue;
    }
    if(this.matches(input, "lamp")) {
      this.say("Oh to sleep in warm, comfy lamp! It's been such a long time!");
      continue;
    }
    if(this.matches(input, "melchior")) {
      this.say("Hm. No - doesn't ring a bell.");
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.sayAll([
        "His defection was a serious blow to our cause. Both Gabel and Fa'hradin are more concerned about it than they dare admit. ...",
        "Alesar is the most gifted smith the djinn race has ever produced, and now he works for the enemy. I am not entirely sure why he defected, but I am convinced it had nothing to do with money. ...",
        "Alesar has been a devout follower of Daraman for as long as I can remember, and he thought little of worldly possessions. In fact, from what I've seen Malor and Baa'leal were quite as astonished about it all as Gabel and Fa'hradin. ...",
        "All I know is that Alesar used to be a kind, helpful djinn. Then one day he disappeared. When he returned he had changed. He had become taciturn and bitter. And all of a sudden he hated humans. All of them. ...",
        "I think he suffered a deep spiritual crisis. Whatever caused this crisis is anyone's guess."
      ]);
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.sayAll([
        "Baa'leal is Malor's lieutenant. He is fiercely loyal to his boss, and that is one of the main reasons why no Efreet has ever dared challenge Malor's authority. If it hadn't been for him a new leader would have come up in Malor's absence. ...",
        "I guess that is why despite all of his shortcomings he still has Malor's trust and support. He is not the brightest djinn under the sun, you know."
      ]);
      continue;
    }

  }

}

NPCScript.prototype.cheeseState = function*({ player }) {

  /*
   * NPCScript.cheeseState
   * Swaps the cheese for the spy report
   */

  if(this.isConfirmation(yield) && gameServer.world.exchangeSystem.takeItems(player, ITEM_ID.CHEESE, 1)) {
    this.say("Meep! Meep! Great! Here is the spyreport for you!");
    gameServer.world.exchangeSystem.giveItems(player, ITEM_ID.SPY_REPORT, 1);
    DJINN_WAR.setMission(player, MISSION.RATA_MARI_REPORT, SIMPLE_STAGE.COMPLETE);
  } else {
    this.say("No cheese - no report.");
  }

  return this.baseState;

}

NPCScript.prototype.onIdle = function() {

  /*
   * NPCScript.onIdle
   * Squeaks after a player who walked away
   */

  this.say("Meep!");

}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Tells a waiting visitor to step back, once Fa'hradin has sent them
   */

  if(DJINN_WAR.getMission(player, MISSION.MARID_SPY_REPORT) > SIMPLE_STAGE.NOT_STARTED) {
    this.say(`And now there's more of you? Great! More attention is just what I need. Step back and wait, ${player.getName()}!`);
  }

}

export { NPCScript };
