import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Turvy's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "Sorry, you do not have so much.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, dear ${player.getName()}. Can I be of any assistance?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye. Do come again!");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "rumour") || this.matches(input, "gossip") || this.matches(input, "news")) {
      this.say("You know a rumour? Well then - don't keep it to yourself.");
      return this.rumourState;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I'm just fine and dandy, thank you for asking.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("It is an absolute honour to provide weaponry and armor to the courageous adventurers of Thais, just so long as you have the gold to pay for it.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Some call me Turvy. Actually, everybody calls me Turvy.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It is nearly time for my afternoon nap, so please hurry!");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Help to self-help - that is my motto.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There is a monster here? HERE?! Time to double the prices!");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("If you want to see dungeons go and insult the guards.  On second thoughts - don't do that.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("It is very effective, but attracts almost as many wannabe heroes as it does rats.");
      continue;
    }
    if(this.matches(input, "assistant")) {
      this.say("I am not a mere assistant! I have a job of great responsibility! But mostly I keep annoying personages away from my boss.");
      continue;
    }
    if(this.matches(input, "annoying")) {
      this.say("Oh gosh - I could tell you some stories. But I won't.");
      continue;
    }
    if(this.matches(input, "thank", "you")) {
      this.say("So polite . . . bless you!");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The Gods of Tibia play games with the fate of Tibians - but they haven't bothered to read the instructions.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Ah, yes, yes, hail to King Tibianus! May he in his infinite wisdom reduce my taxes... and so on...");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A simple shopkeeper, who was last in the queue when they were handing out intelligence.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("Ah, such a shame about poor Benjamin. Lost it a bit after receiving one too many blows to the head.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He does a good line in second-rate scrolls for first-rate prices.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("You can't tech an old monk new tricks. He is stubborn to the extreme and overly concerned about Thais. He should care more about his gods and less about that king.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Bozo - such a tragic story. If only I could remember it.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("The word on the street is that Sam does not forge all his weapons himself, but buys them from his cousin, who is married to a cyclops.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Magic is a thing of the past. Why bother with a colourful bit of rock and a few fancy words when you can have a foot of razor-sharp steel in your hand?!");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("There are people who talk about a rebellion against King Tibianus.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Well, Venore is richer than Thais, and some people want to live in a democracy free from an oppressive tyrant - I mean monarch. I'm not one of them.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Spells - dodgy mumbo jumbo if you ask me. A sword never backfires on its user!");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("A true tragedy - she has lost so many husbands in such unusual circumstances.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Ah... Venore - a wonderful city! Full of culture! So many friendly faces! So unlike Thais!");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is OK - I suppose. Not as nice as Venore, but good for business.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Those women really know how to run things - look at how well the trade is going there!");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("You need to shrink before you go there - they say the dwarves aren't too keen on sharing their mountain with us Tibians.");
      continue;
    }
    if(this.matches(input, "dwarves")) {
      this.say("I don't know much about them - there are some civilised dwarves, of course, but I can never tell whether they are male or female.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("Aah... a beautiful leafy city. Shame about the elves.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Elves are good with a bow and arrow, or so I am told. Shame that they are no good at peace-making.");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("I have never heard any rumours concerning him, isn't that odd?");
      continue;
    }
    if(this.matches(input, "ardua")) {
      this.say("Well - she isn't really my kind of person. Please don't mention her name again.");
      continue;
    }
    if(this.matches(input, "partos")) {
      this.say("Some thief they caught for all I know.");
      continue;
    }
    if(this.matches(input, "gamel")) {
      this.say("Some sinister guy that is. He's not allowed to enter that markethall and thats for a good reason.");
      continue;
    }
    if(this.matches(input, "gamon")) {
      this.say("Shhh! He's a spy! He watches us all the time! Just keep smiling and he'll go away!");
      continue;
    }
    if(this.matches(input, "quest")) {
      this.say("Hmmm yes. I think Topsy might have something for you.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("My offers are weapons, armors, helmets, legs, and shields.");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling leather helmets and chain helmets. What do you want?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling leather, chain, and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }

  }

}

NPCScript.prototype.rumourState = function*() {

  yield;
  this.say("Go on! I can't wait to hear more!");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("I'm so sorry, but I simply must talk to this customer first. Please wait a moment.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
