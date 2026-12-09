import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { DJINN_WAR, FACTION } from "#data/player-storage/quests/djinn-war.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Nah'Bob's lightweight conversation script.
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

  return "Ok. Here you are!";

}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughMoney
   * Turns away a purchase the player cannot afford
   */

  return "Well, come back if you have enough gold.";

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

  return "You do not have one!";

}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {

  /*
   * NPCScript.tradeNotEnoughItemsPlural
   * Turns away a sale of more items than the player carries
   */

  return "You do not have that many!";

}

NPCScript.prototype.canTrade = function(player) {

  /*
   * NPCScript.canTrade
   * Only deals with players who completed Gabel's lamp mission
   */

  return DJINN_WAR.isTrusted(player, FACTION.MARID);

}

NPCScript.prototype.tradeRefused = function(player, item) {

  /*
   * NPCScript.tradeRefused
   * Refuses any answer to an offer while the player lacks Gabel's permission, worded by buying or selling
   */

  if(item.getAction() === "sell") {
    return "I'm sorry, pal. You don't have Gabel's permission to trade with me.";
  }

  return "I'm sorry, pal. But you need Gabel's permission to trade with me.";

}

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Only greets humans sworn to the Marid
   */

  if(!DJINN_WAR.serves(player, FACTION.MARID)) {
    return null;
  }

  this.say(`<Sighs> Another customer! I've only just sat down! What is it, ${player.getName()}?`);

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Sees the player off
   */

  this.say("Bye now. Visit old Bob again one day!");

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * The easy-going Marid trader who deals in weapons and armour with the trusted
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "melchior")) {
      this.say("Of course I remember old Melchior. He used to come up here regularly. Is he dead?");
      return this.melchiorState;
    }
    if(this.matches(input, "name")) {
      this.say("Well, my name is Nah'bob, but I don't like it. Just call me Bob.");
      continue;
    }
    if(this.matches(input, "nah", "bob")) {
      this.say("I don't like that name. Call me Bob.");
      continue;
    }
    if(this.matches(input, "bob")) {
      this.say("Yep, that's me.");
      continue;
    }
    if(this.matches(input, "job")) {
      if(player.getSex().isFemale()) {
        this.sayAll([
          "I'm a trader, lady. You know... selling stuff, buying stuff... that kind of thing. Quite a hassle, actually. ...",
          "If you have the permission to trade with us, check out my latest offers."
        ]);
      } else {
        this.sayAll([
          "I'm a trader, mate. You know... selling stuff, buying stuff... that kind of thing. Quite a hassle, actually. ...",
          "If you have the permission to trade with us, check out my latest offers."
        ]);
      }
      continue;
    }
    if(this.matches(input, "trade")) {
      if(player.getSex().isFemale()) {
        this.say("You want to buy something? Well, be my guest, Lady. Just ask me for my offers!");
      } else {
        this.say("You want to buy something? Well, be my guest, Mister. Just ask me for my offers!");
      }
      continue;
    }
    if(this.matches(input, "permission")) {
      this.say("I am not allowed to trade with you unless Gabel gave you the permission to trade with us.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("He's the boss around here. You know - the big djinn. He's all right.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King? We do not have kings. Not anymore.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("Yes, I am a djinn. How long did it take you to notice?");
      continue;
    }
    if(this.matches(input, "efreet")) {
      this.say("The Efreet are a bunch of freaked out loonies, believe me. Nothing but 'war!' and 'domination!' and 'world rule!' all day long. Those people shoud chill out a bit.");
      continue;
    }
    if(this.matches(input, "marid")) {
      this.sayAll([
        "I guess I am one. I don't know why because I'm not really into all that Daraman stuff about ascetism, you know. ...",
        "But then, I don't like the Efreets' gibberish about war and world domination, either. ...",
        "In the end I chose the side which seemed more tolerant towards attitudes that are a bit... different. And that was clearly the Marid. ...",
        "Besides, Bo'ques chose to side with Gabel. And I would have hated never to eat his cooking again. Did you ever try his Chat d'Aramignon?"
      ]);
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("Now THAT djnn really means stress. Too bad that doofus of an orc king freed him from his prison in the lamp. Gabel should have gotten rid of Malor for good when had the chance to do so.");
      continue;
    }
    if(this.matches(input, "mal", "ouquah")) {
      this.say("Mal'ouquah the Efreet's fortress. I have never seen it, and I don't feel any particular desire to do so.");
      continue;
    }
    if(this.matches(input, "ashta", "daramai")) {
      this.say("Ashta'daramai is the name of this place - 'Daraman's gift'. It's actually a bit misleading, because it was not Daraman who built it. The name refer's to Daraman's teachings, you know.");
      continue;
    }
    if(this.matches(input, "human")) {
      this.sayAll([
        "I have nothing against humans. ...",
        "Sure, there are always those who want to steal from you. ...",
        "Or blackmail you. ...",
        "Or torture you. ...",
        "Or just kill you for no reason. ...",
        "But all in all I think humans are amusing little people."
      ]);
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("They say Zathroth created us because he wanted us to be mindless, greedy killing machines. Well, I'm not so sure about some of the Efreet, but as for me I think he's done a lousy job.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It's a mad, mad world.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Ah yes. Daraman. The old prophet. Well - he was all right, I guess. But I am not sure I agree with him on all matters. I mean - that thing about asceticism... I think he was a bit extreme there.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("They say Darashia is full of relaxed people. To me that sounds like a good place to be.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Yuk! I wouldn't eat that!");
      continue;
    }
    if(this.matches(input, "edron") || this.matches(input, "thais") || this.matches(input, "venore") || this.matches(input, "kazordoon") || this.matches(input, "carlin") || this.matches(input, "ab", "dendriel")) {
      this.say("You are talking about some human place, aren't you?");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("I know Ankrahmun - I've been there before. Lots of pyramids and stuff. Wicked.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The pharaoh? I have heard about that guy. That man is as mad as a march hare.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace in Ankrahmun used to be a place of orgies and of all kinds of debauchery. Aah - those were the days...!");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Yeah right. I don't know what it is about you humans. I have rarely met a human who did not have his head filled with some crazy religious idea.");
      continue;
    }
    if(this.matches(input, "kha", "zeel")) {
      this.say("I like the Kha'zeel mountains. It is true they are boring as hell, but personally I don't mind boredom. I hate excitement. Whenever somebody said 'Oh-that's-gonna-be-so-exciting' some really, really bad thing happened.");
      continue;
    }
    if(this.matches(input, "kha", "labal")) {
      this.sayAll([
        "Did you know that desert used to be fertile land? You should have seen it. It was all lush and verdant - a veritable paradise. ...",
        "There were flowers and birds everywhere, and more delicious food anybody could ever eat. ...",
        "But then that blockhead Baa'leal decided it was a good idea to burn it all down. Damn those stupid Efreet!"
      ]);
      continue;
    }
    if(this.matches(input, "alesar")) {
      this.sayAll([
        "I know Alesar. Ran off to the Efreet, didn't he? Weird story. Always used to be such fanatic followers of Daraman, he and his brother. ...",
        "I guess that happens when you get all freaky about some silly idea. I'm sure that wouldn't have happened if he had taken a more relaxed approach to things. ...",
        "I remember how I always told him to chill out. But he was stubborn as a headstrong donkey. Just like his brother."
      ]);
      continue;
    }
    if(this.matches(input, "brother")) {
      this.say("Haroun is Alesar's brother. Don't talk to him about it, though. Haroun may be a zealous fool, but he's all right. He has suffered enough.");
      continue;
    }
    if(this.matches(input, "fa", "hradin")) {
      this.say("I think Fa'hradin has stopped taking things too seriously long time ago. You just got to love the old cynic.");
      continue;
    }
    if(this.matches(input, "bo", "ques")) {
      this.say("Honestly, if I did not have any other reason for hanging out here Bo'ques's cooking would make me stay.");
      continue;
    }
    if(this.matches(input, "djem")) {
      this.sayAll([
        "The little girl djema is bored out of her mind here so she often comes round. We've always had a barrel of laughs together, she and me - playing chess, telling stories, playing tricks on Haroun. ...",
        "I really like her. I will miss her lots when she's gone. <clears his throat> Hey! Don't tell her I have said that, ok?"
      ]);
      continue;
    }
    if(this.matches(input, "haroun")) {
      this.sayAll([
        "Ah yes - Haroun. My esteemed fellow trader. Stiff like a butler and boring like a tax collector. He is a devout follower of Daraman, but I think he seriously misunderstood his teachings. ...",
        "I don't think it was the old prophet's intention to rid this world of laughter and of smiles."
      ]);
      continue;
    }
    if(this.matches(input, "baa", "leal")) {
      this.sayAll([
        "Baa'leal? Of course I remember old bulldog face. I wasn't surprised at all when I heard that he sided with Malor. Wasn't a great loss anyway. ...",
        "He may be one mean djinn, but he is thicker than a senile ox. To think Malor made him his lieutenant <laughs>!"
      ]);
      continue;
    }
    if(this.matches(input, "wares") || this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "equipment") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("My job around here is to buy and sell weapons, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I'm selling and buying spike swords, war hammers and obsidian lances. Furthermore I would buy fire swords, ice rapiers, dragon lances, fire axes and broadswords from you, if you have any.");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I'm just selling beholder shields. But I'm buying guardian shields, dragon shields, beholder shields, crown shields and phoenix shields.");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I'm selling and buying noble armors. Furthermore I'm buying crown armors and blue robes.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("At this time I'm not selling any helmets. I'm only buying crown helmets, crusader helmets and royal helmets.");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("At this time I'm only buying crown legs. Oh, and I'm also looking for boots of haste!");
      continue;
    }

  }

}

NPCScript.prototype.melchiorState = function*() {

  /*
   * NPCScript.melchiorState
   * Reacts to hearing whether old Melchior is dead
   */

  switch(yield) {
    case "yes":
      this.say("Oh. Well, I suppose that is bad. For him, anyway.");
      break;
    case "no":
      this.say("So the old skinflint is still alive? Amazing! I could have sworn the Efreet knocked the stuffing out of him. No human can fool a djinn for long, you know.");
      break;
  }

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {

  /*
   * NPCScript.onIdle
   * Shrugs off a player who walked away
   */

  this.say("Bye then.");

}
NPCScript.prototype.onAbandon = function(player) {

  /*
   * NPCScript.onAbandon
   * Shrugs off a player who walked away
   */

  this.say("Bye then.");

}
NPCScript.prototype.onBusy = function(player) {

  /*
   * NPCScript.onBusy
   * Tells a waiting player old Bob is busy
   */

  this.say(`Whoa, ${player.getName()}! Easy! Old Bob is busy right now!`);

}

export { NPCScript };
