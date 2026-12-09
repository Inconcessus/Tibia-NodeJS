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
   * Initializes Gregor's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.KNIGHT) {
    this.say(`Welcome home, Knight ${player.getName()}!`);
  } else {
    this.say(`Greetings, ${player.getName()}. What do you want?`);
  }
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
      this.say("I am the first knight. I trained some of the greatest heroes of Tibia.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("You are joking, eh? Of course, you know me. I am Gregor, the first knight.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("It is time to join the Knights!");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Hail to our King!");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("I will never understand this peaceful monks and priests.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("Before she became a priest she won the Miss Tibia contest three times in a row.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("One of Tibia's greatest warriors and strategists.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I teached many of the guards personally.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A fine game to hunt. But be careful, he cheats!");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("General Harkath Bloodblade, a rolemodel.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("He has the muscles, but lacks the guts.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("Always concerned with his profit. What a loss! He was adventuring with baxter in the old days.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("I and my students often share a cask of beer or wine at Frodo's hut.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("A bow might be a fine weapon for someone not strong enough to wield a REAL weapon.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Bah, go away with these sorcerer tricks. Only cowards use tricks.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("A great name, isn't it?");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Old Marvik saved life and limb of many of my boys and girls.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("Some day someone will make something happen to him...");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("He was an adventurer once.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("What an idiot.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("Peaceful farmers.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("If he would have some guts he would fight for what he's talking about.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Many brave warriors died on the quest to find that fabled weapon.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Times of war are at hand.");
      continue;
    }
    if(this.matches(input, "hero")) {
      this.say("Of course, you heard of them. Knights are the best fighters in Tibia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Beautiful Tibia. And with our help everyone is safe.");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("Knights are the warriors of Tibia. Without us, no one would be safe. Every brave and strong man or woman can join us.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in Tibia: Knights, paladins, sorcerers, and druids.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("In a spellbook, your spells are listed. There you will find the pronunciation of each spell. If you want to buy one, visit Muriel, the sorcerer.");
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
NPCScript.prototype.onDefocus = function(player) {
  this.say("Be careful on your journeys.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
