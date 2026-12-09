import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "conjure arrow", {
    "id": PLAYER_SPELL.CONJURE_ARROW,
    "name": "Conjure Arrow",
    "price": 450,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "conjure poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "poison arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ],
  [ "conjure explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I'm sorry, but this spell is only for paladins."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Irea's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellUnavailable = function(player, spellOffer) {
  return "I'm sorry, but this spell is only for paladins.";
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
  return "You do not have the gold to pay me.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "You have learned it now.";
}

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "And here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Hey, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe we will make the deal another time.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Asha Thrazi.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    if(this.matches(input, "name")) {
      this.say("I am known as Irea.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell bows, arrows, crossbows and bolts. I also teach some spells.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("That's unimportant.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("The druids of Carlin seek our guidance now and then.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I don't understand what interest this humans form a far away land have in our town.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Their traders are verry intrusive.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("What is this humans use at all? I don't understabd it.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("His trade seems to be the delivery of messages and items.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Humans or dwarfs will never understand us.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("Bearded, heavy, and small.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Humans have so little time to learn.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I despise them.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("I often listen to their tales.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("They provide us with tools and metal.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("My people love the woods.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("One day we will be reunited.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("They have left so long ago.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Who is that?");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("The master of nature. He nurtures us and is our benevolent protector.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Our people have a bugfarm in the southeast of Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("My news are not for your ears.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I teach spells to create enchanted arrows.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I teach 'Conjure Arrow', 'Poison Arrow', and 'Explosive Arrow'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
