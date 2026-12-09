import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "magic rope", {
    "id": PLAYER_SPELL.MAGIC_ROPE,
    "name": "Magic Rope",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.CITIZEN, VOCATION.KNIGHT, VOCATION.PALADIN, VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "levitate", {
    "id": PLAYER_SPELL.LEVITATE,
    "name": "Levitate",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.CITIZEN, VOCATION.KNIGHT, VOCATION.PALADIN, VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "haste", {
    "id": PLAYER_SPELL.HASTE,
    "name": "Haste",
    "price": 600,
    "magicLevel": 4,
    "vocations": [ VOCATION.CITIZEN, VOCATION.KNIGHT, VOCATION.PALADIN, VOCATION.SORCERER, VOCATION.DRUID ]
  } ],
  [ "berserk", {
    "id": PLAYER_SPELL.BERSERK,
    "name": "Berserk",
    "price": 2500,
    "magicLevel": 5,
    "vocations": [ VOCATION.KNIGHT ],
    "wrongVocation": "This spell is only for knights."
  } ],
  [ "force strike", {
    "id": PLAYER_SPELL.DEATH_STRIKE,
    "name": "Force Strike",
    "price": 600,
    "magicLevel": 2,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "This spell is only for sorcerers and druids."
  } ],
  [ "energy strike", {
    "id": PLAYER_SPELL.ENERGY_STRIKE,
    "name": "Energy Strike",
    "price": 800,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "This spell is only for sorcerers and druids."
  } ],
  [ "flame strike", {
    "id": PLAYER_SPELL.FIRE_STRIKE,
    "name": "Flame Strike",
    "price": 800,
    "magicLevel": 3,
    "vocations": [ VOCATION.SORCERER, VOCATION.DRUID ],
    "wrongVocation": "This spell is only for sorcerers and druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Puffels's lightweight conversation script.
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
  return "I thought so.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "You already know this spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `You must have magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "You do not have enough gold to pay my services.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "From now on you can cast this spell.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say("Yeah, another fool disturbing me, what a joy.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Whatever.");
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
      this.say("I have to teach the spells of least importance to some fools.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Magister Puffels, any problem with that?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Where might I hide a watch, you fool?");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I give nothing for kings, queens... or other people at all.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Fine army that is. Half of them have already deserted.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The day will come even he makes a fatal casting mistake... I know what I am talking about.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I have no use for such stuff.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I was there once, almost died. The fools there mistook me for an ordinary rat, can you believe that!?");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Bah, the whole Tibia can &#&$*# my #$&*!");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I don't care about some remote cities.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Sciences are thriving on this isle.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I heard in Thais the new brand of cheese was... uhm...");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("Hugo? I heared it was an accident that created this beast.");
      continue;
    }
    if(this.matches(input, "beast")) {
      this.say("I don't know more about it.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Ask a shop owner for that.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I have 'Magic Rope', 'Levitate', 'Haste', 'Berserk', 'Force Strike', 'Energy Strike', and 'Flame Strike'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Shut up!");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
