import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kazzan's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Feel welcome in the lands of the children of the enlightened Daraman, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May your soul flourish.");
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Every answer of his is a plain keyword: what is left for the script is his temper
   */

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
      continue;
    }

    if(this.matches(input, "news")) {
      this.say("I don't give much attention to rumours.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus") || this.matches(input, "thais")) {
      this.say("Tibianus is the shepherd of the lost souls of the so called Thaian empire.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Kazzan Ibn Gadral, caliph of Darama.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the caliph of the children of Daraman.");
      continue;
    }
    if(this.matches(input, "caliph")) {
      this.say("A caliph is a leader of his people, just like a king.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thank you.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guard")) {
      this.say("Our people are well prepared to fight for their land and their souls.");
      continue;
    }
    if(this.matches(input, "enemies") || this.matches(input, "enemy")) {
      this.say("The necromancers of Drefia fell under the wrath of the djinns once. If they challenge us again they might lose more than a city.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("When the djinns destroyed the better part of the unholy town in their wrath, the brotherhood hid like worms in the sand.");
      continue;
    }
    if(this.matches(input, "brotherhood")) {
      this.say("The Brotherhood of Bones came here fleeing some war on the continent. They corrupted the settlers of the Thaian colony with ease.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("The minotaurs are another test we have to endure. They inhabit the pyramid which is taboo for our people, as Daraman taught us.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman led our ancestors to the continent Darashia to live a life of simplicity and meditation.");
      continue;
    }
    if(this.matches(input, "taboo")) {
      this.say("Daraman knew our souls might get corupted by the things hidden there.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("I will not entrust foreigners with any quest. Live amongst us for some years and listen to Daraman's teachings and we will see.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The gods are powerful but it's ultimately up to us to work on our souls' ascension.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Once a djinn claimed to have seen it in a dream. I guess it's just that, some dream of a supernatural creature.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarf")) {
      this.say("We have lost contact with the dwarf people of Kazordoon.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("We keep in touch with the queen but did not take sides in the conflict of Carlin and Thais ... yet.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`I will test your patience ${player.getName()}, since I am already talking!`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("May your soul flourish");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("May your soul flourish");
}

export { NPCScript };
