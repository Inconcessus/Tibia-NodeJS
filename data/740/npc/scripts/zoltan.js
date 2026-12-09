import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { HUGO, KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "energy bomb", {
    "id": PLAYER_SPELL.ENERGY_BOMB_RUNE,
    "name": "Energy Bomb",
    "price": 2300,
    "magicLevel": 18,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "No, no, no. This dangerous spell is only for sorcerers."
  } ],
  [ "mass healing", {
    "id": PLAYER_SPELL.MASS_HEALING,
    "name": "Mass Healing",
    "price": 2200,
    "magicLevel": 19,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "No, no, no. This elemental spell is only for druids."
  } ],
  [ "poison storm", {
    "id": PLAYER_SPELL.POISON_STORM,
    "name": "Poison Storm",
    "price": 3400,
    "magicLevel": 28,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "No, no, no. This elemental spell is only for druids."
  } ],
  [ "paralyze", {
    "id": PLAYER_SPELL.PARALYZE_RUNE,
    "name": "Paralyze",
    "price": 1900,
    "magicLevel": 35,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "No, no, no. This elemental spell is only for druids."
  } ],
  [ "ultimate explosion", {
    "id": PLAYER_SPELL.ULTIMATE_EXPLOSION,
    "name": "Ultimate Explosion",
    "price": 8000,
    "magicLevel": 40,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "No, no, no. This dangerous spell is only for sorcerers."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Zoltan's lightweight conversation script.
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
  return `Are you prepared to learn the spell '${spellOffer.name}' for ${spellOffer.price} gold?`;
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "Lost your heart?";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "Want to fool me? You already know this spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `Don't be in high spirits. Advance to magic level ${spellOffer.magicLevel}, and then come again.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Want to learn one of the most powerful spells, and don't even know how much money you have?";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "Congratulations. You now know one of the most powerful spells. Use it wisely.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}, student of the arcane arts.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Use your knowledge wisely");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    if(this.matches(input, "crunor", "caress")) {
 {
      let stage = KAZORDOON_PARADOX.getHugoMyth(context.player);

      if(stage === HUGO.HEARD_MYTH) {
        this.say("A quite undruidic order of druids they were, as far as we know. I have no more enlightening knowledge about them though.");
        KAZORDOON_PARADOX.advanceHugoMyth(context.player, HUGO.HEARD_MYTH);
      } else if(stage > HUGO.HEARD_MYTH) {
        this.say("A quite undruidic order of druids they were, as far as we know. I have no more enlightening knowledge about them though.");
      } else {
        this.say("I am quite busy, ask another time!");
      }
      continue;
    }
    }
    if(this.matches(input, "job")) {
      this.say("I am a teacher of the most powerful spells in Tibia.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known in this world as Zoltan.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It's ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("King Tibianus III was the founder of our academy.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("They rely too much on their brawn instead of their brain.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A fallen sorcerer, indeed. What a shame.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("You will need no weapon if you manipulate the essence of magic.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is a place of barbary.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("There is still much left to be explored in this world.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin's druids waste the influence they have in enviromentalism.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Sciences are thriving on this isle.");
      continue;
    }
    if(this.matches(input, "news") || this.matches(input, "rumors")) {
      this.say("I have no time for chit chat.");
      continue;
    }
    if(this.matches(input, "eremo")) {
      this.say("He is an old and wise man that has seen a lot of Tibia. He is also one of the best magicians. Visit him on his little island.");
      continue;
    }
    if(this.matches(input, "visit")) {
      this.say("You should visit Eremo on his little island. Just ask Pemaret on Cormaya for passage.");
      continue;
    }
    if(this.matches(input, "yenny", "gentle")) {
      this.say("Ah, Yenny the Gentle was one of the founders of the druid order called Crunor's Caress, that has been originated in her hometown Carlin.");
      continue;
    }
    if(this.matches(input, "yenny")) {
      this.say("Yenny? Which Yenny? That is a common name.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Don't bother me with that. Ask in the shops for it.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I have some very powerful spells: 'Energy Bomb', 'Mass Healing', 'Poison Storm', 'Paralyze', and 'Ultimate Explosion'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}. Your time will come.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Use your knowledge wisely.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Use your knowledge wisely.");
}

export { NPCScript };
