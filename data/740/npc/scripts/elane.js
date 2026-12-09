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
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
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
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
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
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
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
   * Initializes Elane's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "Ok. Then not.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `You must be magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Oh. You do not have enough money.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.PALADIN) {
    this.say(`Hi, ${player.getName()}! What can I do for you?`);
  } else {
    this.say(`Welcome to the paladins, ${player.getName()}! Can I help you?`);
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
        return this.levelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.levelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("I am the leader of the Paladins. I help our members.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Elane. I am the famous leader of the Paladins.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Oops. I have forgotten my watch.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("King Tibianus is a wise ruler.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("A humble monk and a wise man.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("Hm, a litte too nice for my taste.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("A fine warrior and a skilled general.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Some paladins serve in the kings army.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Someday I will slay that bastard!");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Harkath Bloodblade is the royal general.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("Strong man. But a little shy.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He sells a lot of useful equipment.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("The alcohol he sells shrouds the mind and the eye.");
      continue;
    }
    if(this.matches(input, "galuna")) {
      this.say("One of the most important members of our guild. She makes all the bows and arrows we need.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("How spineless do you have to be to become a jester?");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("He has some potential.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("If there wouldn't be higher powers to protect him...");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("The McRonalds are simple farmers.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("Yes?");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Just another arrogant sorcerer.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("He and his guildfellows lack the grace of a true warrior.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("A skilled healer, that's for sure.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("A follower of evil that will get what he deserves one day.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A weapon of myth. I don't believe that this weapon exists.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I am a paladin, not a storyteller.");
      continue;
    }
    if(this.matches(input, "member")) {
      this.say("Every paladin profits from his vocation. It has many advantages to be a paladin.");
      continue;
    }
    if(this.matches(input, "profit") || this.matches(input, "advantage")) {
      this.say("We will help you to improve your skills. Besides I offer spells for paladins.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in Tibia: Paladins, knights, sorcerers, and druids.");
      continue;
    }
    if(this.matches(input, "paladin") || this.matches(input, "skill")) {
      this.say("Paladins are great warriors and magicians. Besides that we are excellent missile fighters. Many people in Tibia want to join us.");
      continue;
    }
    if(this.matches(input, "warrior")) {
      this.say("Of course, we aren't as strong as knights, but no druid or sorcerer will ever defeat a paladin with a sword.");
      continue;
    }
    if(this.matches(input, "magician")) {
      this.say("There are many magic spells and runes paladins can use.");
      continue;
    }
    if(this.matches(input, "missile")) {
      this.say("Paladins are the best missile fighters in Tibia!");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("In a spellbook your spells are listed. There you will find the pronunciation of each spell. If you want to buy one, visit Xodet in his magic shop.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to paladins.");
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
  this.say(`Please wait a minute ${player.getName()}.`);
}
NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
