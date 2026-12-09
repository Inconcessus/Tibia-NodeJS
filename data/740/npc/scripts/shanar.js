import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "poison field", {
    "id": PLAYER_SPELL.POISON_FIELD_RUNE,
    "name": "Poison Field",
    "price": 300,
    "magicLevel": 2,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "fire field", {
    "id": PLAYER_SPELL.FIRE_FIELD_RUNE,
    "name": "Fire Field",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "energy field", {
    "id": PLAYER_SPELL.ENERGY_FIELD_RUNE,
    "name": "Energy Field",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "poison wall", {
    "id": PLAYER_SPELL.POISON_WALL_RUNE,
    "name": "Poison Wall",
    "price": 1600,
    "magicLevel": 11,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "fire wall", {
    "id": PLAYER_SPELL.FIRE_WALL_RUNE,
    "name": "Fire Wall",
    "price": 2000,
    "magicLevel": 13,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "energy wall", {
    "id": PLAYER_SPELL.ENERGY_WALL_RUNE,
    "name": "Energy Wall",
    "price": 2500,
    "magicLevel": 18,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Shanar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellUnavailable = function(player, spellOffer) {
  return "I'm sorry, but this spell is only for druids.";
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "As you wish.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "You already know that spell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `You need to improve to magic level ${spellOffer.magicLevel} to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "You do not have enough gold to pay my services.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "From now on you may cast this spell.";
}

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking really bad. Sorry, I can't help you.";
}

NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Here it is.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe you will buy it another time.";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "Ok, then not.";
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

    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I sell weapons, shields, and armor, and teach protective spells.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Shanar Ethkal.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I don't care.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is quite close and we have some trade now and then.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is a town of humans far away.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Those human merchants try to sell their low quality weapons and armor here to ruin my trade.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("He is some human who lives in a stone house in the south of the town.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("This human is sneaking around in the tow far too often.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("That's our race, so what?");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("Ugly and dirty.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Loud and noisy.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I own only a few.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("Idiots.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("That's my caste.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("Squirrels.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("They don't live here.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("Don't know much about them");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("A danger to all.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I don't care about gods.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Perhaps more than a myth.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Nothing I want to talk about.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I teach some spells of protection.");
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
    if(this.matches(input, "spell")) {
      this.say("I teach 'Poison Field', 'Fire Field', 'Energy Field', 'Poison Wall', 'Fire wall', and 'Energy Wall'.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("I have spears, swords, rapiers, daggers, longswords, machetes, staffs, and sabres. Interested?");
      continue;
    }
    if(this.matches(input, "helmet")) {
      this.say("I am selling leather helmets and chain helmets. Anything you'd like to buy?");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("I am selling leather, chain, and brass armor. What do you need?");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("I am selling wooden shields and steel shields. What do you want?");
      continue;
    }
    if(this.matches(input, "trousers") || this.matches(input, "legs")) {
      this.say("I am selling chain legs. Do you want to buy any?");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("I have none here.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
