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
   * Initializes Smiley's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellOffer = function(player, spellOffer) {
  return `... You want '${spellOffer.name}' for ${spellOffer.price} gold?`;
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "... Then not.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "... You already know...";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `... not magic level ${spellOffer.magicLevel}...`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "... More money.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "... Here...";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("... Greeeeeetiiiingssss...");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("... Good... Bye");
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
        this.say("... Missile rune spells ... explosive rune spells ... field rune spells ... wall rune spells ... bomb rune spells.");
        continue;
      }
      if(this.matches(input, "healing", "rune", "spell")) {
        this.say("In this category ... 'Intense Healing Rune', 'Antidote Rune' and 'Ultimate Healing Rune'.");
        continue;
      }
      if(this.matches(input, "support", "rune", "spell")) {
        this.say("In this category ... 'Destroy Field' and 'Chameleon'.");
        continue;
      }
      if(this.matches(input, "summon", "rune", "spell")) {
        this.say("In this category ... 'Convince Creature'.");
        continue;
      }
      if(this.matches(input, "missile", "rune", "spell")) {
        this.say("In this category ... 'Light Magic Missile' and 'Heavy Magic Missile'.");
        continue;
      }
      if(this.matches(input, "explosive", "rune", "spell")) {
        this.say("In this category ... 'Fireball', 'Great Fireball' and 'Explosion'.");
        continue;
      }
      if(this.matches(input, "field", "rune", "spell")) {
        this.say("In this category ... 'Poison Field', 'Fire Field' and 'Energy Field'.");
        continue;
      }
      if(this.matches(input, "wall", "rune", "spell")) {
        this.say("In this category ... 'Fire Wall', 'Poison Wall' and 'Energy Wall'.");
        continue;
      }
      if(this.matches(input, "bomb", "rune", "spell")) {
        this.say("In this category ... 'Firebomb'.");
        continue;
      }
      if(this.matches(input, "rune", "spell")) {
        this.say("... Attack rune spells ... healing rune spells ... support rune spells ... summon rune spells. Which...?");
        continue;
      }
      if(this.matches(input, "instant", "spell")) {
        this.say("... Healing spells ... supply spells ... support spells ... summon spells. Which...?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category ... 'Light Healing', 'Intense Healing', 'Ultimate Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "supply", "spell")) {
        this.say("In this category ... 'Food'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category ... 'Find Person', 'Light', 'Great Light', 'Magic Shield', 'Creature Illusion' and 'Invisible'.");
        continue;
      }
      if(this.matches(input, "summon", "spell")) {
        this.say("In this category ... 'Summon Creature'.");
        continue;
      }
      if(this.matches(input, "spell")) {
        this.say("... Spells... rune spells... instant spells... what you want? ... Or for which magic level?");
        return this.levelState;
      }
      if(this.matches(input, "level")) {
        this.say("... Spell... which magic level...?");
        return this.levelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("... Selling Spells");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("... Smiley");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("... Time?... Not important... anymore.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("...");
      continue;
    }
    if(this.matches(input, "vladruc") || this.matches(input, "urghain")) {
      this.say("... Maaaaassssterrrrr");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("... un...important");
      continue;
    }
    if(this.matches(input, "market")) {
      this.say("... You buy?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("... only sell spells...");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("... more spells...");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("... Ask Chatterbone?");
      continue;
    }
    if(this.matches(input, "druid") || this.matches(input, "power")) {
      this.say("... You... buy spells?");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("... You buy book... store spells... other counter...");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("... Runes... mighty stones... other counter...");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("... Only druids...");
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
      this.say("... Attack rune spells ... healing rune spells ... support rune spells ... summon rune spells. Which...?");
      return this.baseState;
    }
    if(this.matches(input, "instant", "spell")) {
      this.say("... Healing spells ... supply spells ... support spells ... summon spells. Which...?");
      return this.baseState;
    }
    if(this.matches(input, "level")) {
      this.say("Which magic level...?");
      continue;
    }
    if(this.matches(input, "0")) {
      this.say("... For magic level 0 ... 'Find Person', 'Light' and 'Food'.");
      continue;
    }
    if(this.matches(input, "1")) {
      this.say("... For magic level 1 ... 'Light Healing' and 'Light Magic Missile'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("... For magic level 2 ... 'Antidote', 'Intense Healing' and 'Poison Field'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("... For magic level 3 ... 'Great Light', 'Fire Field' and 'Heavy Magic Missile'.");
      continue;
    }
    if(this.matches(input, "4")) {
      this.say("... For magic level 4 ... 'Magic Shield' and 'Intense Healing Rune'.");
      continue;
    }
    if(this.matches(input, "5")) {
      this.say("... For magic level 5 ... 'Antidote Rune', 'Fireball' and 'Energy Field'.");
      continue;
    }
    if(this.matches(input, "6")) {
      this.say("... For magic level 6 ... 'Destroy Field'.");
      continue;
    }
    if(this.matches(input, "8")) {
      this.say("... For magic level 8 ... 'Ultimate Healing'.");
      continue;
    }
    if(this.matches(input, "9")) {
      this.say("... For magic level 9 ... 'Great Fireball' and 'Firebomb'.");
      continue;
    }
    if(this.matches(input, "10")) {
      this.say("... For magic level 10 ... 'Creature Illusion' and 'Convince Creature'.");
      continue;
    }
    if(this.matches(input, "11")) {
      this.say("... For magic level 11 ... 'Ultimate Healing Rune', 'Chameleon' and 'Poison Wall'.");
      continue;
    }
    if(this.matches(input, "12")) {
      this.say("... For magic level 12 ... 'Explosion'.");
      continue;
    }
    if(this.matches(input, "13")) {
      this.say("... For magic level 13 ... 'Fire Wall'.");
      continue;
    }
    if(this.matches(input, "15")) {
      this.say("... For magic level 15 ... 'Invisible'.");
      continue;
    }
    if(this.matches(input, "16")) {
      this.say("... For magic level 16 ... 'Summon Creature'.");
      continue;
    }
    if(this.matches(input, "18")) {
      this.say("... For magic level 18 ... 'Energy Wall'.");
      continue;
    }

      this.say("... Only spells for magic level 0 to 6 ... 8 to 13 ... 15 ... 16 and 18...");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`... Wait... ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
