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
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "create food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure arrow", {
    "id": PLAYER_SPELL.CONJURE_ARROW,
    "name": "Conjure Arrow",
    "price": 450,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "fireball", {
    "id": PLAYER_SPELL.FIREBALL_RUNE,
    "name": "Fireball",
    "price": 800,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "poison arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Razan's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings ${player.getName()}. What leads you to me?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Daraman's blessings.");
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
        return this.knightLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.knightLevelState;
      }

    }

    // Only paladins hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.PALADIN)) {
      if(this.matches(input, "rune", "spell")) {
        this.say("I sell 'Light Magic Missile', 'Heavy Magic Missile', 'Fireball' and 'Destroy Field'.");
        continue;
      }
      if(this.matches(input, "instant", "spell")) {
        this.say("I sell healing spells, supply spells and support spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing', 'Intense Healing', 'Ultimate Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "supply", "spell")) {
        this.say("In this category I have 'Food', 'Conjure Arrow', 'Poisoned Arrow' and 'Explosive Arrow'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category I have 'Find Person', 'Light', 'Great Light', 'Magic Shield' and 'Invisible'.");
        continue;
      }
      if(this.matches(input, "spell")) {
        this.say("I can teach you rune spells and instant spells. What kind of spell do you wish to learn? You can also tell me for which magic level you would like to learn a spell, if you prefer that.");
        return this.paladinLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.paladinLevelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("I am the weaponmaster of Caliph Kazzan the great.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Razan ... Razan Ibn Rublai.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("You are talking of what you are wasting right now?");
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("We owe caliph Kazzan our loyality and gratitude, thrice praised be his name.");
      continue;
    }
    if(this.matches(input, "shalmar")) {
      this.say("He is competent. That's fine enough for a mage.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("Some people in Darashia rely to much on the services of these creatures. I wonder if they keep the path in mind.");
      continue;
    }
    if(this.matches(input, "path")) {
      this.say("The path of enlightenment, leading to ascension as thaught to us by Daraman.");
      continue;
    }
    if(this.matches(input, "enlightenment") || this.matches(input, "ascension") || this.matches(input, "daraman")) {
      this.say("Better talk to Kasmir about that.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Maybe a worthy oponent, but probably only another of these spellcasting cowards.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "guards")) {
      this.say("This information is confidential.");
      continue;
    }
    if(this.matches(input, "kasmir")) {
      this.say("You will find him in the Muhayin, the sacred tower of meditation.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("The skill should make a fighter strong, not the weapon.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I don't care for rumours but for facts.");
      continue;
    }
    if(this.matches(input, "weaponmaster")) {
      this.say("I mastered the arts of close combat and distance fight alike. I teach both, paladins and knights in their ways.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is a dangerous place for body and for soul.");
      continue;
    }
    if(this.matches(input, "knight") || this.matches(input, "paladin")) {
      this.say("The way of the warrior is not that different from the way to ascension.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("In a spellbook, your spells are listed. There you will find the pronunciation of each spell. Rely more on your skills, though.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only teach spells to knights and paladins.");
      continue;
    }

  }

}

NPCScript.prototype.knightLevelState = function*(context) {

  /*
   * NPCScript.knightLevelState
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
    if(this.matches(input, "level")) {
      this.say("For which magic level would you like to learn a spell?");
      continue;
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

NPCScript.prototype.paladinLevelState = function*(context) {

  /*
   * NPCScript.paladinLevelState
   * Topic 2: which spells a magic level has. A category is answered and ends the level talk
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "rune", "spell")) {
      this.say("I sell 'Light Magic Missile', 'Heavy Magic Missile', 'Fireball' and 'Destroy Field'.");
      return this.baseState;
    }
    if(this.matches(input, "instant", "spell")) {
      this.say("I sell healing spells, supply spells and support spells. Which of these interests you most?");
      return this.baseState;
    }
    if(this.matches(input, "level")) {
      this.say("For which magic level would you like to learn a spell?");
      continue;
    }
    if(this.matches(input, "0")) {
      this.say("For magic level 0 I have 'Find Person', 'Light' and 'Food'.");
      continue;
    }
    if(this.matches(input, "1")) {
      this.say("For magic level 1 I have 'Light Healing' and 'Light Magic Missile'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("For magic level 2 I have 'Antidote', 'Intense Healing' and 'Conjure Arrow'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light' and 'Heavy Magic Missile'.");
      continue;
    }
    if(this.matches(input, "4")) {
      this.say("For magic level 4 I have 'Magic Shield'.");
      continue;
    }
    if(this.matches(input, "5")) {
      this.say("For magic level 5 I have 'Fireball' and 'Poisoned Arrow'.");
      continue;
    }
    if(this.matches(input, "6")) {
      this.say("For magic level 6 I have 'Destroy Field'.");
      continue;
    }
    if(this.matches(input, "8")) {
      this.say("For magic level 8 I have 'Ultimate Healing'.");
      continue;
    }
    if(this.matches(input, "10")) {
      this.say("For magic level 10 I have 'Explosive Arrow'.");
      continue;
    }
    if(this.matches(input, "15")) {
      this.say("For magic level 15 I have 'Invisible'.");
      continue;
    }

      this.say("Sorry, I have only spells for magic level 0 to 6, 8, 10 and 15.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Be patient, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
