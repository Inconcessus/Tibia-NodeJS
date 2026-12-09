import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "ultimate light", {
    "id": PLAYER_SPELL.ULTIMATE_LIGHT,
    "name": "Ultimate Light",
    "price": 1600,
    "magicLevel": 12,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and sorcerers."
  } ],
  [ "soulfire", {
    "id": PLAYER_SPELL.SOULFIRE_RUNE,
    "name": "Soulfire",
    "price": 1800,
    "magicLevel": 13,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and sorcerers."
  } ],
  [ "soul fire", {
    "id": PLAYER_SPELL.SOULFIRE_RUNE,
    "name": "Soulfire",
    "price": 1800,
    "magicLevel": 13,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and sorcerers."
  } ],
  [ "magic wall", {
    "id": PLAYER_SPELL.MAGIC_WALL_RUNE,
    "name": "Magic Wall",
    "price": 2100,
    "magicLevel": 14,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "I'm sorry, but this spell is only for sorcerers."
  } ],
  [ "undead legion", {
    "id": PLAYER_SPELL.UNDEAD_LEGION,
    "name": "Undead Legion",
    "price": 2000,
    "magicLevel": 15,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "cancel invisibility", {
    "id": PLAYER_SPELL.CANCEL_INVISIBILITY,
    "name": "Cancel Invisibility",
    "price": 1600,
    "magicLevel": 12,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "I'm sorry, but this spell is only for sorcerers."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Gundralph's lightweight conversation script.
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
  return "Hmm, but next time.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "Hmm, you already know this spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `Hmm, you need to advance to magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Hmm, you don't have enough money to pay my service.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "Voila, from now on you can cast this spell. Use your knowledge wisely.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, be welcome ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Goodbye");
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
      this.say("I am a teacher for some powerful Spells.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("They call me Gundralph.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Let me see, it's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Unfortunately, I never met King Tibianus III in person.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("They live in the castle to the west.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("How low can a sorceror sink.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("An awesome weapon if it exists.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I see Thais as a lost course.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is so big and we have only so little time to travel.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is a fine place for druids.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Sciences are thriving on this isle.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I have heard nothing of intrest lately, sorry.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Please ask the stationer in the west tower for that.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I have 'Ultimate Light', 'Soulfire', 'Magic Wall', 'Cancel Invisibility', and 'Undead Legion'. Are you interested?");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}, please.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Goodbye.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Goodbye.");
}

export { NPCScript };
