import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "conjure bolt", {
    "id": PLAYER_SPELL.CONJURE_BOLT,
    "name": "Conjure Bolt",
    "price": 750,
    "magicLevel": 6,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "animate dead", {
    "id": PLAYER_SPELL.ANIMATE_DEAD_RUNE,
    "name": "Animate Dead",
    "price": 1200,
    "magicLevel": 7,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and sorcerers."
  } ],
  [ "envenom", {
    "id": PLAYER_SPELL.ENVENOM_RUNE,
    "name": "Envenom",
    "price": 1000,
    "magicLevel": 7,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "heal friend", {
    "id": PLAYER_SPELL.HEAL_FRIEND,
    "name": "Heal Friend",
    "price": 800,
    "magicLevel": 7,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "desintegrate", {
    "id": PLAYER_SPELL.DISINTEGRATE_RUNE,
    "name": "Desintegrate",
    "price": 900,
    "magicLevel": 8,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins, sorcerers, and druids."
  } ],
  [ "disintegrate", {
    "id": PLAYER_SPELL.DISINTEGRATE_RUNE,
    "name": "Desintegrate",
    "price": 900,
    "magicLevel": 8,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins, sorcerers, and druids."
  } ],
  [ "strong haste", {
    "id": PLAYER_SPELL.STRONG_HASTE,
    "name": "Strong Haste",
    "price": 1300,
    "magicLevel": 8,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and sorcerers."
  } ],
  [ "poison bomb", {
    "id": PLAYER_SPELL.POISON_BOMB_RUNE,
    "name": "Poison Bomb",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Ursula's lightweight conversation script.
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

NPCScript.prototype.learnSpellOffer = function(player, spellOffer) {
  return `Do you want to learn the spell '${spellOffer.name}' for ${spellOffer.price} gold?`;
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "As you wish.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "I'm sorry, but you already know this spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `I'm sorry, but you need magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "I'm sorry, but you don't have enough gold to pay for it.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "Congratulations. From now on you can cast this spell.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Howdy ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Bye");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {

    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    if(this.matches(input, "job")) {
      this.say("I teach some basic spells.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Ursula.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't own a watch.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king spent a lot of money for our library.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I would prefer an army of spellcasters, but they are ok.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Ah, come on, he can't be that poweful and evil as all say.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A myth born out of some knights' inferiority complex.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Ah, yes, I remember my time there, old Muriel teaching me the basics.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Isn't it a fine world we live in.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("They should have been more careful with this town, before they lost it.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Sciences are thriving on this isle.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I heard about things you never would believe. Please come back when I have more time to chat.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("I'm sorry, but I don't have one. Ask Thomas in the west tower about that.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I have 'Conjure Bolt', 'Animate Dead', 'Envenom', 'Heal Friend', 'Desintegrate', 'Poison Bomb', and 'Strong Haste'. Which one do you want to learn?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Gimme one more minute ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Bye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Bye.");
}

export { NPCScript };
