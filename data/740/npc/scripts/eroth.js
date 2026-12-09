import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "chameleon", {
    "id": PLAYER_SPELL.CHAMELEON_RUNE,
    "name": "Chameleon",
    "price": 1300,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "creature illusion", {
    "id": PLAYER_SPELL.CREATURE_ILLUSION,
    "name": "Creature Illusion",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "convince creature", {
    "id": PLAYER_SPELL.CONVINCE_CREATURE_RUNE,
    "name": "Convince Creature",
    "price": 1300,
    "magicLevel": 10,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "summon creature", {
    "id": PLAYER_SPELL.SUMMON_CREATURE,
    "name": "Summon Creature",
    "price": 2000,
    "magicLevel": 16,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Eroth's lightweight conversation script.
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
  return "I thought so.";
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

NPCScript.prototype.onFocus = function(player) {
  this.say("I greet thee, outsider.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi. Go, where you have to go.");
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
      this.say("I am the leader of the Cenath caste.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Eroth Ramathi.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("That is a inferior concept invented by the minor races.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Their druids seek my counsel quite often. I provide them with as many insights their little minds can keep up with and I feel appropriate.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("A city of filth and dirt. Any elf should visit this city at least once to see what a society without good guidance can become.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The merchants of venore have prooven usefull and are therefore tolerated.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("A stupid human who won't comprehend our complex society.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("A human who dreams to become an elf. It would be funny if it were not that pathetic.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Our people have no use for kings or queens.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Our people are the children of light and darkness, the heirs of dusk and dawn.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("The diggers are not welcome in our realm.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("We tolerate them and allow them to be used by us.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("The Kuridai have the distasteful habit to keep some trolls for inferior work.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Stop this Kuridai nonsense.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("We are the shepherds of our people. The other castes need our guidance.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("The Kuridai are aggressive and victims of their instincts. Without our help they would surely die in a foolish war.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("They lack the understanding of unity. We are keeping them together and prevent them from being slaughtered one by one.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("They are fools and almost deserve the extinction that awaits them. Though we will take it upon us to rescue even them by leading them home.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They are gone. They alone were almost equal to us Cenath among elvenkind.");
      continue;
    }
    if(this.matches(input, "dreamer")) {
      this.say("The Teshial were masters of the so called dream magic.");
      continue;
    }
    if(this.matches(input, "dream", "master") || this.matches(input, "dreammaster")) {
      this.say("The dream masters, though overestimated, wielded some impressive power without much practical use.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A human born evil. Another evidence of the destructive potential of that race.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Gods are for the weak. We will master the world on our own. We need no gods.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Just another human myth.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I heared the new human settlement in the west became independent from the human empire.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("Magic comes almost naturally to the Cenath. We keep the secrets of ages.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Druids master spells of defence, healing, and nature.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Sorcerers are not attuned to nature and therefore can't master it.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("You are narrow minded to think in such boundaries.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Cenath rarely use spellbooks. The minor castes rely on them though.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I can teach the spells 'Magic Shield', 'Invisible', 'Destroy Field', 'Creature Illusion', 'Chameleon', 'Convince Creature', and 'Summon Creature'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Silence!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Asha Thrazi.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Asha Thrazi.");
}

export { NPCScript };
