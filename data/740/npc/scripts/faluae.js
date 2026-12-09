import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "create food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Faluae's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellUnavailable = function(player, spellOffer) {
  return "I'm sorry, but this spell is only for druids and paladins.";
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
  this.say("Greetings, traveller.");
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

    if(this.matches(input, "job")) {
      this.say("I am the spokesperson of the Deraisim caste.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known as Faluae Ethrathil.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Sorry, I don't know.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("For a human city Carlin is not that bad. Its still a scar in the natural enviroment of course.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is fa away and that is a good thing.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("I don't appreciate that my people buy that much human wares but there is little I can do about it.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("He is the thaian ambassador.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("He is the assistant of the thaian ambassador.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("I know nothing about kings.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("The elves are split in three castes: the Deraisim, the Kuridai, and the Cenath.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("Funny little people sometimes. But their tunnels are harmful to the enviroment.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("I don't like their stone cities and their stench.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("I still can't stand the thought of the Kuridai keeping these disgusting creatures in our settlement.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I don't understand what you mean.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("They think they are so wise but they lost the ability to adore the simple things.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("They are paranoid, what makes them so aggressive.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("We only stay here to keep our people together. We hunt for them, provide them with food, and scout the area.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("Our lost brothers and sisters. Oh, we miss them so much.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("I can only hope they will return one day.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("I hope this fallen servant of evil will never find us.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I praise the Great Tree and Mother Earth, who gave birth to all life, and Nera, the celestial paladin.");
      continue;
    }
    if(this.matches(input, "nera")) {
      this.say("The lady of spring, helper of Crunor and Earth itself.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("What is that?");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, the only news I have concern the growth of plants and the coming and going of animal herds.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I learned a little about some minor spells.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Druids are very close to Crunor.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("They are so ... destructive.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Sorry, I have none on me.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I could teach you the spells of 'Light', 'Great Light', 'Food', and 'Find Person'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Sorry, I am busy now.");
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
