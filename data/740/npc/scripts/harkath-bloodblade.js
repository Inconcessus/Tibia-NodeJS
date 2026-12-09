import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Harkath Bloodblade's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Salutations, commoner ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * The general addresses a lady differently, and takes the suggestion that he sells anything badly
   */

  while(true) {

    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(context.player);
      continue;
    }

    if(this.matches(input, "job")) {
      if(context.player.getSex().isFemale()) {
        this.say("My Lady, I am the general of the king's army.");
        continue;
      }

      this.say("I am the general of the king's army.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Are you suggesting I am corruptible?");
      return this.corruptibleState;
    }
    if(this.matches(input, "news")) {
      this.say("No news are good news.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("HAIL TO KING TIBIANUS, OUR WISE LEADER!");
      continue;
    }
    if(this.matches(input, "leader")) {
      this.say("King Tibianus III is our wise and just leader.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am in perfect condition, commoner.");
      continue;
    }
    if(this.matches(input, "red", "guard")) {
      this.say("They are our special forces. Some serve as city guards, others as secret police.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("The best sorcerers, paladins, knights, and druids of our forces are chosen to serve as silver guards. They are the bodyguards of the king.");
      continue;
    }
    if(this.matches(input, "join", "army")) {
      this.say("Sorry, we don't recruit today. Perhaps you can join by doing a quest for the king.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("The army protects our city. I divided it into three battlegroups.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("It is my duty to lead the armed forces of our beloved city into battle against our enemies.");
      continue;
    }
    if(this.matches(input, "enemies") || this.matches(input, "enemy")) {
      this.say("Evil has many faces. The servants of evil cannot always be recognized as easily as Ferumbras, for instance.");
      continue;
    }
    if(this.matches(input, "battlegroup")) {
      this.say("The battlegroups are the 'dogs of war', the 'red guards', and the 'silver guards'.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle is prepared to withstand any direct assault.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("We all live under the rule of our beloved king.");
      continue;
    }
    if(this.matches(input, "dogs", "of", "war")) {
      this.say("They are our main army.");
      continue;
    }
    if(this.matches(input, "secret", "police")) {
      this.say("The branch of the red guard that serves as secret police is known as the TBI.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("The Tibian Bureau of Investigation. Kind of secret police. I don't bother much about such things, I prefer my fights eye to eye.");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("I don't know much about him. He is a very secretive person.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("The rapid growth of the city makes it hard to patrol and vulnerable to attacks.");
      continue;
    }
    if(this.matches(input, "scum")) {
      this.say("We will eliminate all resistance against law and order!");
      continue;
    }
    if(this.matches(input, "stutch") || this.matches(input, "harsky")) {
      this.say("He is one of our best men and serves in the silver guard.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("I hardly know him.");
      continue;
    }
    if(this.matches(input, "sam") || this.matches(input, "weapon") || this.matches(input, "armor")) {
      this.say("Sam is responsible to supply our troops with weapons and armor.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("AH! WHAT A WOMAN!");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He was an adventurer once. He was a fine fighter but lacked the discipline to serve in our army.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("He was the king's general before I was promoted. Poor guy, lost his mind in a battle against the evil Ferumbras.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is allied with evil itself! Each time we kill him he returns to take revenge.");
      continue;
    }
    if(this.matches(input, "join")) {
      this.say("Join what?");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("Sometimes the king calls for heroes. Keep eyes and ears open! I also heared Baxter has some work for young adventurers.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I whorship Banor, the first warrior!");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("He is the idol of all knights and paladins.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Don't mention the dark one!");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("The orcs, trolls, and cyclopses sacrificed more than one of my men to Brog, the raging one.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("They seldom dare to attack the city itself.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("In the legends it is told, that this weapon made its wielder able to fight the mightiest demons hand to hand.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Ask Chester of the T.B.I. about that.");
      continue;
    }

  }

}

NPCScript.prototype.corruptibleState = function*({ player }) {

  /*
   * NPCScript.corruptibleState
   * Saying yes to that is worth a burn
   */

  if((yield) === "yes") {
    this.punishInsult(player);
    return this.baseState;
  }

  this.say("You should be careful with your words!");

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("SILENCE! I am busy!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
