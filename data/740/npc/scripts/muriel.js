import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { VOCATION } from "#player/vocation.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "poison field", {
    "id": PLAYER_SPELL.POISON_FIELD_RUNE,
    "name": "Poison Field",
    "price": 300,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "fire field", {
    "id": PLAYER_SPELL.FIRE_FIELD_RUNE,
    "name": "Fire Field",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "fireball", {
    "id": PLAYER_SPELL.FIREBALL_RUNE,
    "name": "Fireball",
    "price": 800,
    "magicLevel": 5,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "energy field", {
    "id": PLAYER_SPELL.ENERGY_FIELD_RUNE,
    "name": "Energy Field",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "fire wave", {
    "id": PLAYER_SPELL.FIRE_WAVE,
    "name": "Fire Wave",
    "price": 850,
    "magicLevel": 7,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "great fireball", {
    "id": PLAYER_SPELL.GREAT_FIREBALL_RUNE,
    "name": "Great Fireball",
    "price": 1200,
    "magicLevel": 9,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "fire bomb", {
    "id": PLAYER_SPELL.FIRE_BOMB_RUNE,
    "name": "Fire Bomb",
    "price": 1500,
    "magicLevel": 9,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "energy beam", {
    "id": PLAYER_SPELL.ENERGY_BEAM,
    "name": "Energy Beam",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "creature illusion", {
    "id": PLAYER_SPELL.CREATURE_ILLUSION,
    "name": "Creature Illusion",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "poison wall", {
    "id": PLAYER_SPELL.POISON_WALL_RUNE,
    "name": "Poison Wall",
    "price": 1600,
    "magicLevel": 11,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "explosion", {
    "id": PLAYER_SPELL.EXPLOSION_RUNE,
    "name": "Explosion",
    "price": 1800,
    "magicLevel": 12,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "fire wall", {
    "id": PLAYER_SPELL.FIRE_WALL_RUNE,
    "name": "Fire Wall",
    "price": 2000,
    "magicLevel": 13,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "great energy beam", {
    "id": PLAYER_SPELL.GREAT_ENERGY_BEAM,
    "name": "Great Energy Beam",
    "price": 1800,
    "magicLevel": 14,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "summon creature", {
    "id": PLAYER_SPELL.SUMMON_CREATURE,
    "name": "Summon Creature",
    "price": 2000,
    "magicLevel": 16,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "energy wall", {
    "id": PLAYER_SPELL.ENERGY_WALL_RUNE,
    "name": "Energy Wall",
    "price": 2500,
    "magicLevel": 18,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "energy wave", {
    "id": PLAYER_SPELL.ENERGY_WAVE,
    "name": "Energy Wave",
    "price": 2500,
    "magicLevel": 20,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "sudden death", {
    "id": PLAYER_SPELL.SUDDEN_DEATH_RUNE,
    "name": "Sudden Death",
    "price": 3000,
    "magicLevel": 25,
    "vocations": [ VOCATION.SORCERER ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Muriel's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "Then not.";
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "You need more money.";
}

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Come back when you have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Hmm, maybe next time.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.SORCERER) {
    this.say(`Welcome back, ${player.getName()}!`);
  } else {
    this.say(`Greetings, ${player.getName()}! Looking for wisdom and power, eh?`);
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

    // Only sorcerers hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.SORCERER)) {
      if(this.matches(input, "attack", "rune", "spell")) {
        this.say("I sell missile rune spells, explosive rune spells, field rune spells, wall rune spells and bomb rune spells.");
        continue;
      }
      if(this.matches(input, "support", "rune", "spell")) {
        this.say("In this category I have 'Destroy Field'.");
        continue;
      }
      if(this.matches(input, "missile", "rune", "spell")) {
        this.say("In this category I have 'Light Magic Missile', 'Heavy Magic Missile' and 'Sudden Death'.");
        continue;
      }
      if(this.matches(input, "explosive", "rune", "spell")) {
        this.say("In this category I have 'Fireball', 'Great Fireball' and 'Explosion'.");
        continue;
      }
      if(this.matches(input, "field", "rune", "spell")) {
        this.say("In this category I have 'Poison Field', 'Fire Field' and 'Energy Field'.");
        continue;
      }
      if(this.matches(input, "wall", "rune", "spell")) {
        this.say("In this category I have 'Fire Wall', 'Poison Wall' and 'Energy Wall'.");
        continue;
      }
      if(this.matches(input, "bomb", "rune", "spell")) {
        this.say("In this category I have 'Firebomb'.");
        continue;
      }
      if(this.matches(input, "rune", "spell")) {
        this.say("I sell attack rune spells and support rune spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "instant", "spell")) {
        this.say("I sell attack spells, healing spells, support spells and summon spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "attack", "spell")) {
        this.say("In this category I have 'Fire Wave', 'Energy Wave', 'Energy Beam' and 'Great Energy Beam'.");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing', 'Intense Healing', 'Ultimate Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category I have 'Find Person', 'Light', 'Great Light', 'Magic Shield', 'Creature Illusion' and 'Invisible'.");
        continue;
      }
      if(this.matches(input, "summon", "spell")) {
        this.say("In this category I have 'Summon Creature'.");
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
      this.say("I am the second sorcerer. I am selling spellbooks and spells.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("You may call me Muriel.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is unimportant.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king is a patron of the arcane arts.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He has some minor magic powers.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("Pretty and compentent.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("He's not as dumb as the average fighter but a warrior nonetheless.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "general")) {
      this.say("We supply the army with some sorcerer recruits now and then.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I wonder how he actually got this awesome powers.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("A simple smith.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("He has our permission to sell mana fluids.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("A bar is no place that suits a scholar like me.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("She is quite proud of her puny magic tricks.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("I don't like jokes about my name!");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("Knights! Childs with swords. Not worth of any attention.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("Marvik and his Sorcerers lack spells with real power.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He's not a jester but a poor joke himself.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("I don't know him.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("Only his boss keeps him from being burned to ashes.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "donald") || this.matches(input, "mcronald")) {
      this.say("Simple farmers.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("He is rumoured to posses some secrets our guild might find ... interesting.");
      continue;
    }
    if(this.matches(input, "lungelen")) {
      this.say("She keeps the whole wisdom of our ancestors and leads our guild.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("The enchantements on this weapon must be awesome.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Our guild is working on a new spell, but I won't give away any details yet.");
      continue;
    }
    if(this.matches(input, "flaming", "pit")) {
      this.say("These pits, you refer to, might be the legendary 'Pits of Inferno', also known as the 'Nightmare Pits'.");
      continue;
    }
    if(this.matches(input, "pits", "inferno") || this.matches(input, "nightmare", "pit")) {
      this.say("They are rumoured to be hidden somewhere in the Plains of Havoc, far to the east.");
      continue;
    }
    if(this.matches(input, "wisdom")) {
      this.say("The wisdom of spellcasting is the source of power.");
      continue;
    }
    if(this.matches(input, "ancestor")) {
      this.say("There were many generations of sorcerers in the past. Today a lot of people want to join us.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("A sorcerer spends his lifetime studying spells to gain power.");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("Of course, power is the most important thing in the universe.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in Tibia: Sorcerers, paladins, knights, and Sorcerers.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("Each spell, that starts with 'Ad', needs a rune. You have to hold a blank rune in one of your hands when you cast it. You can buy runes at the magic shop.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to Sorcerers.");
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
      this.say("I sell attack rune spells and support rune spells. Which of these interests you most?");
      return this.baseState;
    }
    if(this.matches(input, "instant", "spell")) {
      this.say("I sell attack spells, healing spells, support spells and summon spells. Which of these interests you most?");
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
      this.say("For magic level 1 I have 'Light Healing' and 'Light Magic Missile'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("For magic level 2 I have 'Antidote', 'Intense Healing' and 'Poison Field'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light', 'Fire Field' and 'Heavy Magic Missile'.");
      continue;
    }
    if(this.matches(input, "4")) {
      this.say("For magic level 4 I have 'Magic Shield'.");
      continue;
    }
    if(this.matches(input, "5")) {
      this.say("For magic level 5 I have 'Fireball' and 'Energy Field'.");
      continue;
    }
    if(this.matches(input, "6")) {
      this.say("For magic level 6 I have 'Destroy Field'.");
      continue;
    }
    if(this.matches(input, "7")) {
      this.say("For magic level 7 I have 'Fire Wave'.");
      continue;
    }
    if(this.matches(input, "8")) {
      this.say("For magic level 8 I have 'Ultimate Healing'.");
      continue;
    }
    if(this.matches(input, "9")) {
      this.say("For magic level 9 I have 'Great Fireball' and 'Firebomb'.");
      continue;
    }
    if(this.matches(input, "10")) {
      this.say("For magic level 10 I have 'Energy Beam' and 'Creature Illusion'.");
      continue;
    }
    if(this.matches(input, "11")) {
      this.say("For magic level 11 I have 'Poison Wall'.");
      continue;
    }
    if(this.matches(input, "12")) {
      this.say("For magic level 12 I have 'Explosion'.");
      continue;
    }
    if(this.matches(input, "13")) {
      this.say("For magic level 13 I have 'Fire Wall'.");
      continue;
    }
    if(this.matches(input, "14")) {
      this.say("For magic level 14 I have 'Great Energy Beam'.");
      continue;
    }
    if(this.matches(input, "15")) {
      this.say("For magic level 15 I have 'Invisible'.");
      continue;
    }
    if(this.matches(input, "16")) {
      this.say("For magic level 16 I have 'Summon Creature'.");
      continue;
    }
    if(this.matches(input, "18")) {
      this.say("For magic level 18 I have 'Energy Wall'.");
      continue;
    }
    if(this.matches(input, "20")) {
      this.say("For magic level 20 I have 'Energy Wave'.");
      continue;
    }
    if(this.matches(input, "25")) {
      this.say("For magic level 25 I have 'Sudden Death'.");
      continue;
    }

      this.say("Hmm, I have no spells for this magic level, but for many magic levels from 0 to 25.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait a moment, ${player.getName()}.`);
}
NPCScript.prototype.onDefocus = function(player) {
  this.say("Farewell.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
