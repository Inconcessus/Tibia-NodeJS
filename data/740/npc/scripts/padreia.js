import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { HUGO, KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";
import { VOCATION } from "#player/vocation.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.DRUID ]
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
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "poison field", {
    "id": PLAYER_SPELL.POISON_FIELD_RUNE,
    "name": "Poison Field",
    "price": 300,
    "magicLevel": 2,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "fire field", {
    "id": PLAYER_SPELL.FIRE_FIELD_RUNE,
    "name": "Fire Field",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.DRUID ]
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
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "energy field", {
    "id": PLAYER_SPELL.ENERGY_FIELD_RUNE,
    "name": "Energy Field",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "great fireball", {
    "id": PLAYER_SPELL.GREAT_FIREBALL_RUNE,
    "name": "Great Fireball",
    "price": 1200,
    "magicLevel": 9,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "fire bomb", {
    "id": PLAYER_SPELL.FIRE_BOMB_RUNE,
    "name": "Fire Bomb",
    "price": 1500,
    "magicLevel": 9,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "creature illusion", {
    "id": PLAYER_SPELL.CREATURE_ILLUSION,
    "name": "Creature Illusion",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.DRUID ]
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
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "explosion", {
    "id": PLAYER_SPELL.EXPLOSION_RUNE,
    "name": "Explosion",
    "price": 1800,
    "magicLevel": 12,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "fire wall", {
    "id": PLAYER_SPELL.FIRE_WALL_RUNE,
    "name": "Fire Wall",
    "price": 2000,
    "magicLevel": 13,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "summon creature", {
    "id": PLAYER_SPELL.SUMMON_CREATURE,
    "name": "Summon Creature",
    "price": 2000,
    "magicLevel": 16,
    "vocations": [ VOCATION.DRUID ]
  } ],
  [ "energy wall", {
    "id": PLAYER_SPELL.ENERGY_WALL_RUNE,
    "name": "Energy Wall",
    "price": 2500,
    "magicLevel": 18,
    "vocations": [ VOCATION.DRUID ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Padreia's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.DRUID) {
    this.say(`Crunor's blessings. I am glad to see you again, ${player.getName()}!`);
  } else {
    this.say("Welcome to our humble guild, wanderer. May I be of any assistance to you?");
  }
}

NPCScript.prototype.onDefocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.DRUID) {
    this.say(`Farewell, ${player.getName()}.`);
  } else {
    this.say("Farewell.");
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
        return this.levelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.levelState;
      }

    }

    if(this.matches(input, "footnote")) {
      if(KAZORDOON_PARADOX.getHugoMyth(context.player) === HUGO.HEARD_CRUNORS_CARESS) {
        this.say("They thought they have to bring Crunor to the people, if people did not find to Crunor of their own. To achieve that they founded the inn Crunor's Cottage, south of Mt. Sternum.");
        KAZORDOON_PARADOX.advanceHugoMyth(context.player, HUGO.HEARD_CRUNORS_CARESS);
      } else {
        this.say("I have to attend other business, ask later please.");
      }
      continue;
    }
    if(this.matches(input, "job") || this.matches(input, "grand", "druid")) {
      this.say("I am the grand druid of Carlin. I am responsible for the guild, the fields, and our citizens health.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Padreia, Grand Druid of our fine city.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is just a crystal pillar. The center of creation and life.");
      continue;
    }
    if(this.matches(input, "member")) {
      this.say("Our members wield magic powers of protection and healing.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "power")) {
      this.say("Every member of the Druids is able to learn the numerous spells of our craft.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("We are druids, preservers of life. Our magic is about defense, healing, and nature.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Sorcerers are destrucitve. Their power lies in destruction and pain.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Your vocation is your profession. There are four vocations in this world: Druids, paladins, knights, and sorcerers.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("In a spellbook, your spells are listed. There you will find the pronunciation of each spell. If you want to buy one, visit Rachel.");
      continue;
    }
    if(this.matches(input, "crunor", "caress")) {
      this.say("Don't ask. They were only an unimportant footnote of history.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to druids.");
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
  this.say(`Please wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.DRUID) {
    this.say(`Farewell, ${player.getName()}. May Crunor be with you, my child.`);
  } else {
    this.say("Farewell. May Crunor be with you.");
  }
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
