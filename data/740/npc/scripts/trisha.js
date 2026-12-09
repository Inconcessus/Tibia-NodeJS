import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { VOCATION } from "#player/vocation.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.KNIGHT ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Trisha's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.KNIGHT) {
    this.say(`Welcome back, knight ${player.getName()}!`);
  } else {
    this.say(`Salutations, ${player.getName()}. What can I do for you?`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(player.getSex().isFemale() ? "Take care, sister." : "Don't hurt yourself with that weapon, little one.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {

    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    // Only knights hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.KNIGHT)) {
      if(this.matches(input, "instant", "spell")) {
        this.say("I can teach you healing spells and support spells. What kind of spell do you wish to learn?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category I have 'Light', 'Find Person' and 'Great Light'.");
        continue;
      }
      if(this.matches(input, "spell")) {
        this.say("I can teach you healing spells and support spells. What kind of spell do you wish to learn? You can also tell me for which magic level you would like to learn a spell, if you prefer that.");
        return this.levelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("I am the high knight of Carlin. I trained the the greatest heroines and even some males.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Trisha Ironfist.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It is time for a fight!");
      continue;
    }
    if(this.matches(input, "hero")) {
      this.say("Heroes are knights and knights are heroes, of course.");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("Knights are the true heroes of Tibia. Fame can only be earned by hand to hand combat. Brave women can join us, and we even accept suitable males now and then.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in Tibia: Knights, paladins, sorcerers, and druids.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("In a spellbook, all your spells are listed. There you will find the pronunciation of each spell. If you want to buy one, visit the magicians shop in the south of Carlin.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to knights.");
      continue;
    }

  }

}

NPCScript.prototype.levelState = function*(context) {

  /*
   * NPCScript.levelState
   * Topic 2: which spells a magic level has. A category is answered and ends the level talk
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "healing", "spell")) {
      this.say("In this category I have 'Light Healing' and 'Antidote'.");
      return this.baseState;
    }
    if(this.matches(input, "support", "spell")) {
      this.say("In this category I have 'Light', 'Find Person' and 'Great Light'.");
      return this.baseState;
    }
    if(this.matches(input, "0")) {
      this.say("For magic level 0 I have 'Find Person' and 'Light'.");
      continue;
    }
    if(this.matches(input, "1")) {
      this.say("For magic level 1 I have 'Light Healing'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("For magic level 2 I have 'Antidote'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light'.");
      continue;
    }

      this.say("Sorry, I have only spells for magic level 0, 1, 2 and 3.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Be careful on your journeys.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Be careful on your journeys.");
}

export { NPCScript };
