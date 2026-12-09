import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Promotion } from "#npc/npc-trait-promotion.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Emperor Kruzak's vocation promotion service
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: vocation promotion
Object.assign(NPCScript.prototype, Promotion.prototype);
NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Welcomes a player who asks for the emperor's attention
   */

  this.say("Hiho, may Fire and Earth bless you, my child.");

}

NPCScript.prototype.onDefocus = function(player) {

  /*
   * NPCScript.onDefocus
   * Handles the focused player ending the conversation
   */

  this.say(`Farewell, ${player.getName()}, my child!`);

}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Handles Emperor Kruzak's general conversation keywords
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("Well, I am Emperor Kruzak Dustbeard, son of Fire and Earth, second only to the gods, jawoll.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Well, I am the emperor of the dwarfs. It's my duty to protect my folk and give them justice.");
      continue;
    }
    if(this.matches(input, "promote") || this.matches(input, "promotion")) {
      return this.promotionState;
    }
    if(this.matches(input, "justice")) {
      this.say("Well, justice is a difficult thing. Can one be just to all at once, and if not, to whom should he be just?");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Well, I am too old to care about gossip anymore.");
      continue;
    }
    if(this.matches(input, "tibia") || this.matches(input, "land")) {
      this.say("Well, the gods handed the lands over to the younger races, but my people will leave this word in dignity.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Well, I'm fine, the last centuries have been good to me, jawoll.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("Well, our people need no castle, our home IS a fortress.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Well, what do you expect kings to sell?");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("Well, we honor Father Earth and Mother Fire. Some of us even follow the teachings of additional gods.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Well, all dwarfs could be considered citizens. We are brothers and sisters in Fire and Earth.");
      continue;
    }
    if(this.matches(input, "noodles")) {
      this.say("WAAAH! Don't mention that beast! It was after the bones of our ancestors, last time King Tibianus visted us!");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Well, we are prepared even for him.");
      continue;
    }
    if(this.matches(input, "treasure")) {
      this.say("Well, we are not poor people, but we have ways to defend our wealth.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Well, it's up to the younger ones to slay the beasts that roam the lands and the tunnels.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Well, I am too busy to help you, but feel free to ask around.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("Well, if you wander the world with open eyes, you will see the quests without asking.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money") || this.matches(input, "tax")) {
      this.say("Well, our people love gold; that's common knowledge.");
      continue;
    }
    if(this.matches(input, "mines")) {
      this.say("Well, our mines have been invaded by a basilisk. We trapped him with a cave in. The hero that could bring me the body of the beast will get a great reward.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Well, there are a lot of dungeons in the lands, waiting to be explored by the daring ones.");
      continue;
    }
    if(this.matches(input, "equipment") || this.matches(input, "food")) {
      this.say("Well, go and buy it in the city.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Well, after some centuries I stopped to worry about time anymore.");
      continue;
    }
    if(this.matches(input, "hero") || this.matches(input, "adventurer")) {
      this.say("Well, we dwarfs produced some of the greatest heroes of all times.");
      continue;
    }
    if(this.matches(input, "emperor")) {
      this.say("Well, I am the emperor of the dwarfs and the oldest living dwarf, jawoll!");
      continue;
    }
    if(this.matches(input, "age") || this.matches(input, "old") || this.matches(input, "youth")) {
      this.say("Well, I don't want to talk about my age.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Well, you better ask the general.");
      continue;
    }
    if(this.matches(input, "enemy") || this.matches(input, "enemies")) {
      this.say("Well, only a dead enemy is a good enemy.");
      continue;
    }
    if(this.matches(input, "thais") || this.matches(input, "carlin")) {
      this.say("Well we are at peace with Carlin and Thais.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("Well, go and see the wonders of our cities yourself.");
      continue;
    }
    if(this.matches(input, "shop")) {
      this.say("Well, my subjects maintain many fine shops. Go and have a look at their wares.");
      continue;
    }
    if(this.matches(input, "merchant") || this.matches(input, "craftsmen")) {
      this.say("Well, there are some in our city. Go and visit them.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("Well, we have two guilds in our town, the Knights and the Sorcerers.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("Well, we don't fear them. They seem more occupied with the humans anyway.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Well, they are not as bad as one might think.");
      continue;
    }
    if(this.matches(input, "paladin")) {
      this.say("Well, we have some crossbowmen in our army but rely more on our knights.");
      continue;
    }
    if(this.matches(input, "legola")) {
      this.say("Well, isn't that the leader of the Carlin Paladins?");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Well, the High Paladin is a woman that deserves respect. I admired most Elanes I met in my life.");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("Well, dwarfish knights are feared by our enemies in the whole world.");
      continue;
    }
    if(this.matches(input, "trisha")) {
      this.say("Well, that's the Carlin High Knight, isn't she? Not to bad as fighter for a big one.");
      continue;
    }
    if(this.matches(input, "sorceror")) {
      this.say("Well, the sorcerers are followers of the elemental powers.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Well, Durin is one of the celestial paladins, messenger of the gods. He is the protector of the dwarfish race.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Well, we have almost no druids in our town. If need arises we can call for them from Carlin.");
      continue;
    }
    if(this.matches(input, "padreia")) {
      this.say("Well, thats an trustworthy ally of dwarfs.");
      continue;
    }
    if(this.matches(input, "good") || this.matches(input, "evil")) {
      this.say("Well, good and evil will fight each other for all eternity.");
      continue;
    }
    if(this.matches(input, "order")) {
      this.say("Well, order is of great importance. Life has to follow rules, so do we.");
      continue;
    }
    if(this.matches(input, "chaos")) {
      this.say("Well, chaos is the ancient enemy. Dwarfs bring order to the world and give things shape. We are enemies of chaos.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Well, well, well, the godblade. A myth? Perhaps. Even in my youth, it was only a legend.");
      continue;
    }
    if(this.matches(input, "reward")) {
      this.say("Well, isn't it reward enough to talk to the emperor of all dwarfs?");
      continue;
    }
    if(this.matches(input, "tbi") || this.matches(input, "t", "b", "i")) {
      this.say("Well, I don't think our southern allies have agents in our town.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Well, it is a colony of this human king.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("It is said that he lives on a small island near Edron. Maybe the people there know more about him.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Gone, like swallowed from the earth!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Gone, like swallowed from the earth!");
}

export { NPCScript };
