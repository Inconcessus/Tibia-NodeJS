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
   * Initializes Tothdral's lightweight conversation script.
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

NPCScript.prototype.onFocus = function() {
  this.say("Be mourned, pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Strive for enlightenment, mourned mortal.");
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
      this.say("I am the foremost astrologer and supreme magus of this city.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Tothdral. They call me 'The Seeker Beyond the Grave'.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is your problem. It is no longer mine.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("Our temple is a centre of spirituality and learning. The temple and the serpentine tower work hand in hand for the good of all people, whether they are alive or undead.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The immortal pharaoh is our god and our example. He alone holds the secrets that will save us all from the greedy grasp of the false gods.");
      continue;
    }
    if(this.matches(input, "oldpharaoh")) {
      this.say("He has been given a chance to ascend. I am sure he will feel nothing but thankfulness for this divine son, our revered pharaoh.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("If you know how to listen to them they will reveal ancient secrets to you.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("This world is only a shadow of the worlds that have been. That was long ago, before the true gods fought each other in the godwars and the false gods rose to claim their heritage.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("Those cities that bow to the false gods will fall prey to their treacherous greed sooner or later.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("The dwarves should have learned their lessons, but these boneheaded fools still don't see there is only one way to escape the false gods' grasp.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves are nothing but idle riff-raff. They embrace the vain amusements of physical pleasure. Eternal damnation will be their lot.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This continent is mostly free from the servants of the false gods. Those who live here may hope to become worthy one day of the first steps towards ascension.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("Their foolishness is great, but perhaps they still can be saved. If only they listened and accepted the next step to ascension.");
      continue;
    }
    if(this.matches(input, "next", "step")) {
      this.say("Undeath alone will rid you of the temptations that blur your vision of the true path.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("He was so close. ... and still he failed to draw the right conclusions.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("This city is as old as the sands that surround it, and it is built on previous settlements that date back even further in time. Perhaps only the wise scarabs know the full story of this place.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Mortality is your curse. When you are worthy the burden of mortality will be taken from your shoulders.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("The self-styled gods were nothing but minor servants of the true gods. They steal the soul of any mortal foolish enough to believe in them. They plan to use the stolen souls to ascend to true godhood.");
      continue;
    }
    if(this.matches(input, "godswar")) {
      this.say("This war brought about the end of the true universe. That which is left now is but a shadow of former glories, a bleak remainder of what once was. The true gods perished and their essence was dispersed throughout the remaining universe.");
      continue;
    }
    if(this.matches(input, "great", "suffering")) {
      this.say("The great suffering is a phase of steady decline that will end eventually in void and emptiness unless some divine power such as our pharaoh will reverse it. Mend your ways and follow him! Perhaps you will be chosen to join him in his noble struggle.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("The essence of the true gods is omnipresent in the universe. We all share this divine heritage, for every single one of us carries the divine spark inside him. This is the reason we all have a chance to ascend to godhood, too.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("The Akh'rah Uthun is the trinity of existence, the three that are one. The Akh, the shell, the Rah, the source of power, and the Uthun, our consciousness, form this union.");
      continue;
    }
    if(this.matches(input, "steal", "souls")) {
      this.say("The false gods harvest the souls of the dead to secure their stolen powers and status.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("The Akh is a tool. As long as it is alive it is a burden and source of weakness, but if you ascend to undeath it becomes a useful tool that can be used to work towards greater ends.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("Undeath is an improvement. It is the gateway to goals that are nobler than eating, drinking or other fulfilments of trivial physical needs..");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("The Rah is what the ignorant might call the soul. But it's more than that. It is the divine spark in all of us, the source of energy that keeps us alive.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("The Uthun is the part of the trinity that is easiest to form. It consists of our recollections of the past and of our thoughts. It is that which determines who we are in this world and it gives us guidance throughout our existence.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("The dead mourn the living because they are weak and excluded from ascension.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("The arena is a suitable distraction for the Uthun of the mortals. It might even serve as a place for them to prove their worth. If they pass the test they may be freed of their mortal shells.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The residence of the pharaoh should be worshipped just as the pharaoh is worshipped. Don't enter until you have business there.");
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
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Your incivility will not be tolerated much longer.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Your incivility will not be tolerated much longer.");
}

export { NPCScript };
