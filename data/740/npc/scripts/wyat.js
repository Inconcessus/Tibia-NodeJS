import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Wyat's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("Salutations!");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("LONG LIVE THE KING!");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of the sheriff is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("I have no news for the public.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "leader")) {
      this.say("HAIL TO KING TIBIANUS!");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thanks.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I am in the safety business.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the sheriff of the Thaian territory.");
      continue;
    }
    if(this.matches(input, "red", "guard")) {
      this.say("Most of the red guards serve as cityguards, some work for the TBI though.");
      continue;
    }
    if(this.matches(input, "silver", "guard")) {
      this.say("They are our elite forces.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("I usually work with the townguards only.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Old Bloodblade does a fine job.");
      continue;
    }
    if(this.matches(input, "enemies") || this.matches(input, "enemy") || this.matches(input, "criminal") || this.matches(input, "murderer")) {
      this.say("Our enemies are numerous and not all are obvious.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle should be relatively safe from criminal transgressions.");
      continue;
    }
    if(this.matches(input, "subject")) {
      this.say("There are certain criminal objects in the population of our town.");
      continue;
    }
    if(this.matches(input, "secret", "police")) {
      this.say("All i can tell you is, that it's known as the TBI.");
      continue;
    }
    if(this.matches(input, "tbi")) {
      this.say("The Tibian Bureau of Investigation. If you want to know more, ask Chester Kahs about it, but I doubt you'll get any vital information.");
      continue;
    }
    if(this.matches(input, "chester")) {
      this.say("His bureau is at the northgate.");
      continue;
    }
    if(this.matches(input, "city")) {
      this.say("The city is not as bad as some people might claim, but we certainly have our problems here.");
      continue;
    }
    if(this.matches(input, "problem")) {
      this.say("We will handle each problem with care.");
      continue;
    }
    if(this.matches(input, "stutch") || this.matches(input, "harsky")) {
      this.say("A fine warrior, indeed. He is one of the king's bodyguards.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He's so funny, I could listen to his jokes for hours.");
      continue;
    }
    if(this.matches(input, "sam") || this.matches(input, "weapon") || this.matches(input, "armor")) {
      this.say("Sam, the Thaian smith, is a man of great diligence. Whenever in need of weapons or armor, just ask him.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("A woman of great skill and courage. No one deserves the title of a Grandmaster of the Paladins more then her.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He was a rowdy in his youth, but now he's a fine citizen as far as I can tell.");
      continue;
    }
    if(this.matches(input, "benjamin")) {
      this.say("The poor fool lost his mind some years ago. It's a good thing they gave him a job in the post office.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He attacked our town at several occasions but was repelled each time.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("Look up our 'Tibia's most wanted' lists.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I am follower of Banor.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("He is the patron of justice and bravery.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Don't mention this name!");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("The more primitive races such as orcs often worship the raging one.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Thais should be relatively safe from direct assaults of monsters.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("If you have any news about the whereabouts of that blade, report it to me.");
      continue;
    }
    if(this.matches(input, "rebellion")) {
      this.say("Luckily that's nothing I have to care about.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("I am busy!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
