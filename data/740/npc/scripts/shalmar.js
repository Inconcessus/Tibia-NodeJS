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
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "create food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "poison field", {
    "id": PLAYER_SPELL.POISON_FIELD_RUNE,
    "name": "Poison Field",
    "price": 300,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "fire field", {
    "id": PLAYER_SPELL.FIRE_FIELD_RUNE,
    "name": "Fire Field",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "intense healing rune", {
    "id": PLAYER_SPELL.INTENSE_HEALING_RUNE,
    "name": "Intense Healing Rune",
    "price": 600,
    "magicLevel": 4,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "create intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING_RUNE,
    "name": "Intense Healing Rune",
    "price": 600,
    "magicLevel": 4,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "antidote rune", {
    "id": PLAYER_SPELL.ANTIDOTE_RUNE,
    "name": "Antidote Rune",
    "price": 600,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "create antidote", {
    "id": PLAYER_SPELL.ANTIDOTE_RUNE,
    "name": "Antidote Rune",
    "price": 600,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "fireball", {
    "id": PLAYER_SPELL.FIREBALL_RUNE,
    "name": "Fireball",
    "price": 800,
    "magicLevel": 5,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "energy field", {
    "id": PLAYER_SPELL.ENERGY_FIELD_RUNE,
    "name": "Energy Field",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "great fireball", {
    "id": PLAYER_SPELL.GREAT_FIREBALL_RUNE,
    "name": "Great Fireball",
    "price": 1200,
    "magicLevel": 9,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "fire bomb", {
    "id": PLAYER_SPELL.FIRE_BOMB_RUNE,
    "name": "Fire Bomb",
    "price": 1500,
    "magicLevel": 9,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "creature illusion", {
    "id": PLAYER_SPELL.CREATURE_ILLUSION,
    "name": "Creature Illusion",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "convince creature", {
    "id": PLAYER_SPELL.CONVINCE_CREATURE_RUNE,
    "name": "Convince Creature",
    "price": 1300,
    "magicLevel": 10,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "ultimate healing rune", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING_RUNE,
    "name": "Ultimate Healing Rune",
    "price": 1500,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "create ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING_RUNE,
    "name": "Ultimate Healing Rune",
    "price": 1500,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "chameleon", {
    "id": PLAYER_SPELL.CHAMELEON_RUNE,
    "name": "Chameleon",
    "price": 1300,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "poison wall", {
    "id": PLAYER_SPELL.POISON_WALL_RUNE,
    "name": "Poison Wall",
    "price": 1600,
    "magicLevel": 11,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "explosion", {
    "id": PLAYER_SPELL.EXPLOSION_RUNE,
    "name": "Explosion",
    "price": 1800,
    "magicLevel": 12,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "fire wall", {
    "id": PLAYER_SPELL.FIRE_WALL_RUNE,
    "name": "Fire Wall",
    "price": 2000,
    "magicLevel": 13,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "summon creature", {
    "id": PLAYER_SPELL.SUMMON_CREATURE,
    "name": "Summon Creature",
    "price": 2000,
    "magicLevel": 16,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "energy wall", {
    "id": PLAYER_SPELL.ENERGY_WALL_RUNE,
    "name": "Energy Wall",
    "price": 2500,
    "magicLevel": 18,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "fire wave", {
    "id": PLAYER_SPELL.FIRE_WAVE,
    "name": "Fire Wave",
    "price": 850,
    "magicLevel": 7,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "energy beam", {
    "id": PLAYER_SPELL.ENERGY_BEAM,
    "name": "Energy Beam",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.SORCERER ]
  } ],
  [ "great energy beam", {
    "id": PLAYER_SPELL.GREAT_ENERGY_BEAM,
    "name": "Great Energy Beam",
    "price": 1800,
    "magicLevel": 14,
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
   * Initializes Shalmar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "You need more money.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Daraman's blessings, ${player.getName()}.`);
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
        return this.sorcererLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.sorcererLevelState;
      }

    }

    // Only druids hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.DRUID)) {
      if(this.matches(input, "attack", "rune", "spell")) {
        this.say("I sell missile rune spells, explosive rune spells, field rune spells, wall rune spells and bomb rune spells.");
        continue;
      }
      if(this.matches(input, "healing", "rune", "spell")) {
        this.say("In this category I have 'Intense Healing Rune', 'Antidote Rune' and 'Ultimate Healing Rune'.");
        continue;
      }
      if(this.matches(input, "support", "rune", "spell")) {
        this.say("In this category I have 'Destroy Field' and 'Chameleon'.");
        continue;
      }
      if(this.matches(input, "summon", "rune", "spell")) {
        this.say("In this category I have 'Convince Creature'.");
        continue;
      }
      if(this.matches(input, "missile", "rune", "spell")) {
        this.say("In this category I have 'Light Magic Missile' and 'Heavy Magic Missile'.");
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
        this.say("I sell attack rune spells, healing rune spells, support rune spells and summon rune spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "instant", "spell")) {
        this.say("I sell healing spells, supply spells, support spells and summon spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing', 'Intense Healing', 'Ultimate Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "supply", "spell")) {
        this.say("In this category I have 'Food'.");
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
        return this.druidLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.druidLevelState;
      }

    }

    if(this.matches(input, "name")) {
      this.say("I am Shalmar Ibn Djinbar, the caliph's magician and astrologer.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I teach magic spells to the worthy.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()} right now.`);
      continue;
    }
    if(this.matches(input, "caliph") || this.matches(input, "kazzan")) {
      this.say("The caliph has the strong soul needed to guide his people.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("His weakness is evident by the rotting of his soul.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A strong mind and a pure soul has no need for such items.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("It's a city of souls who failed to see the need of ascension.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is filled with wonderous places and items.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I heared it's a city of druids.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Talk to Kasmir about that issue. It's not my place to pose as a teacher since I am a student, too.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumour") || this.matches(input, "rumor")) {
      this.say("News are distractions. Nothing of importance happens outside your own soul.");
      continue;
    }
    if(this.matches(input, "sorcerer") || this.matches(input, "druid")) {
      this.say("The way of the magician is not that different from the way to ascension.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I'm teaching spells to sorcerers and druids. I also used to sell magic goods, but my assistant Asima in the next room does that now for me.");
      continue;
    }
    if(this.matches(input, "rune") || this.matches(input, "life", "fluid") || this.matches(input, "mana", "fluid") || this.matches(input, "blank", "rune") || this.matches(input, "spellbook")) {
      this.say("I don't sell this anymore, it sort of kept on confusing me to do that much work. Please talk to my assistant Asima in the next room to purchase magic goods.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to Sorcerers and Druids.");
      continue;
    }

  }

}

NPCScript.prototype.sorcererLevelState = function*(context) {

  /*
   * NPCScript.sorcererLevelState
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

NPCScript.prototype.druidLevelState = function*(context) {

  /*
   * NPCScript.druidLevelState
   * Topic 2: which spells a magic level has. A category is answered and ends the level talk
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "rune", "spell")) {
      this.say("I sell attack rune spells, healing rune spells, support rune spells and summon rune spells. Which of these interests you most?");
      return this.baseState;
    }
    if(this.matches(input, "instant", "spell")) {
      this.say("I sell healing spells, supply spells, support spells and summon spells. Which of these interests you most?");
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
      this.say("For magic level 2 I have 'Antidote', 'Intense Healing' and 'Poison Field'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light', 'Fire Field' and 'Heavy Magic Missile'.");
      continue;
    }
    if(this.matches(input, "4")) {
      this.say("For magic level 4 I have 'Magic Shield' and 'Intense Healing Rune'.");
      continue;
    }
    if(this.matches(input, "5")) {
      this.say("For magic level 5 I have 'Antidote Rune', 'Fireball' and 'Energy Field'.");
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
    if(this.matches(input, "9")) {
      this.say("For magic level 9 I have 'Great Fireball' and 'Firebomb'.");
      continue;
    }
    if(this.matches(input, "10")) {
      this.say("For magic level 10 I have 'Creature Illusion' and 'Convince Creature'.");
      continue;
    }
    if(this.matches(input, "11")) {
      this.say("For magic level 11 I have 'Ultimate Healing Rune', 'Chameleon' and 'Poison Wall'.");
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

      this.say("Sorry, I have only spells for magic level 0 to 6, 8 to 13, 15, 16 and 18.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}!`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
