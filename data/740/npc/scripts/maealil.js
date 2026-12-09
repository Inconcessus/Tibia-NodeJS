import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "intense healing rune", {
    "id": PLAYER_SPELL.INTENSE_HEALING_RUNE,
    "name": "Intense Healing Rune",
    "price": 600,
    "magicLevel": 4,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "create intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING_RUNE,
    "name": "Intense Healing Rune",
    "price": 600,
    "magicLevel": 4,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "antidote rune", {
    "id": PLAYER_SPELL.ANTIDOTE_RUNE,
    "name": "Antidote Rune",
    "price": 600,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "create antidote", {
    "id": PLAYER_SPELL.ANTIDOTE_RUNE,
    "name": "Antidote Rune",
    "price": 600,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "ultimate healing rune", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING_RUNE,
    "name": "Ultimate Healing Rune",
    "price": 1500,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "create ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING_RUNE,
    "name": "Ultimate Healing Rune",
    "price": 1500,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Maealil's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellUnavailable = function(player, spellOffer) {
  return spellOffer.wrongVocation;
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "As you wish.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "You already know that spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `You need to advance to magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "You do not have enough gold to pay my services.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "From now on you can cast this spell.";
}

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healHealthy = function(player) {
  return null;
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi, traveller.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "blessing")) {
      this.say("There are five different blessings available in five sacred places. These blessings are: the spiritual shielding, the spark of the phoenix, the embrace of tibia, the fire of the suns and the wisdom of solitude.");
      continue;
    }
    if(this.matches(input, "sacred", "places")) {
      this.say("Just ask in which of the five blessings you are interested in.");
      continue;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPIRITUAL_SHIELDING)) {
        this.say("I see you received the spiritual shielding in the whiteflower temple south of Thais.");
        continue;
      }
      this.say("You can receive the spiritual shielding in the whiteflower temple south of Thais.");
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPARK_OF_THE_PHOENIX)) {
        this.say("I an sense that the spark of the phoenix already was given to you by the dwarven priests of earth and fire in Kazordoon.");
        continue;
      }
      this.say("The spark of the phoenix is given by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "embrace")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_EMBRACE_OF_TIBIA)) {
        this.say("I can sense the druids north of Carlin provided you with the embrace of tibia.");
        continue;
      }
      this.say("The druids north of Carlin can provide you with the embrace of tibia.");
      continue;
    }
    if(this.matches(input, "fire", "suns") || this.matches(input, "suns")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_FIRE_OF_THE_SUNS)) {
        this.say("I can see you recieved the blessing of the two suns in the suntower near Ab'Dendriel .");
        continue;
      }
      this.say("Ask for the blessing of the two suns in the suntower near Ab'Dendriel .");
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_WISDOM_OF_SOLITUDE)) {
        this.say("I can sense you already talked to the hermit Eremo on the isle of Cormaya and recieved this blessing.");
        continue;
      }
      this.say("Talk to the hermit Eremo on the isle of Cormaya about this blessing.");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.healPlayer(context.player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a mystic.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known as Maealil.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I don't own one of those little machines.");
      continue;
    }
    if(this.matches(input, "mystic")) {
      this.say("I am a philosopher and healer.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("We are an ancient race, abandoned by the gods and doomed to find our way alone.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("They cultivate earth but don't understand it.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("They are somewhat orcish in their nature.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I don't think it's a good idea to keep servants.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("My parents were Deraisim but joined the Cenath caste before my birth.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("I hope they don't do something foolish one day.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("Unfortunately they are to busy to care for the finer things in life.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("They should join our town for their and our own safety.");
      continue;
    }
    if(this.matches(input, "teshial") || this.matches(input, "dream")) {
      this.say("I would love to learn more about the Teshial.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Only another servant of evil.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("The great tree is the beginning for all things living and Priyla helps us to understand that.");
      continue;
    }
    if(this.matches(input, "priyla")) {
      this.say("The daughter of the stars gives us knowledge and teaches us magic.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Is that a new kind of bug the Deraisim found?");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I don't know anything of importance.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I can heal you or even teach you some spells of healing.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Druids are great healers.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("They understand so few...");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("I have none here.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I teach the spells 'Light Healing', 'Antidote', 'Antidote Rune', 'Intense Healing', 'Intense Healing Rune, 'Ultimate Healing', and 'Ultimate Healing Rune'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, please wait a moment ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
