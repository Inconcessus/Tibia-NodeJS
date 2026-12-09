import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";

// The key he sells, cut to the hellgate door
const COPPER_KEY = 2089;

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "fireball", {
    "id": PLAYER_SPELL.FIREBALL_RUNE,
    "name": "Fireball",
    "price": 800,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN, VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids and paladins."
  } ],
  [ "great fireball", {
    "id": PLAYER_SPELL.GREAT_FIREBALL_RUNE,
    "name": "Great Fireball",
    "price": 1200,
    "magicLevel": 9,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "fire bomb", {
    "id": PLAYER_SPELL.FIRE_BOMB_RUNE,
    "name": "Fire Bomb",
    "price": 1500,
    "magicLevel": 9,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ],
  [ "explosion", {
    "id": PLAYER_SPELL.EXPLOSION_RUNE,
    "name": "Explosion",
    "price": 1800,
    "magicLevel": 12,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I'm sorry, but this spell is only for druids."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Elathriel's lightweight conversation script.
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

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeOffer = function(player, item) {

  if(item.getId() === COPPER_KEY) {
    return `If you are that curious, do you want to buy a key for ${item.calculateCost()} gold? Don't blame me if you get sucked in.`;
  }

  return Trader.prototype.tradeOffer.call(this, player, item);
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Come back when you have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Believe me, it's better for you that way.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Asha Thrazi, stranger.");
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
      this.say("Not that I like to talk to you, but I am Elathriel Shadowslayer.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the leader of the Kuridai and the Az'irel of Ab'dendriel. Humans would call it sheriff, executioner, or avenger.");
      continue;
    }
    if(this.matches(input, "sheriff")) {
      this.say("Sometimes people get imprisoned for some time. True criminals will be cast out and for comitting the worst crimes offenders are thrown into the hellgate.");
      continue;
    }
    if(this.matches(input, "executioner")) {
      this.say("Sometimes people get imprisoned for some time. True criminals will be cast out and for comitting the worst crimes offenders are thrown into the hellgate.");
      continue;
    }
    if(this.matches(input, "avenger")) {
      this.say("Sometimes people get imprisoned for some time. True criminals will be cast out and for comitting the worst crimes offenders are thrown into the hellgate.");
      continue;
    }
    if(this.matches(input, "hellgate")) {
      this.say("It was here among other structures, like the depot tower, before our people came here. It's secured by a sealed door.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I couldn't care less.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("We watch this city and the actions of its inhabitants closely.");
      continue;
    }
    if(this.matches(input, "door") || this.matches(input, "sealed")) {
      this.say("For safety we keep the door to the hellgate locked all times. I have the keys to open it when needed.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("The thain kingdom and we share some enemys, so its only logical to cooperate in a few areas.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The merchants of venore provide us with some usefull goods. Still I an convinced that they get more out of our bargain then we do.");
      continue;
    }
    if(this.matches(input, "roderick")) {
      this.say("He is tolerated here as the spokesman of the thaian king.");
      continue;
    }
    if(this.matches(input, "olrik")) {
      this.say("This human is too unimportant to be even mentioned.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("It's hard for some of my people to grasp the true concept of a strong leader.");
      continue;
    }
    if(this.matches(input, "tibianus") || this.matches(input, "eloise")) {
      this.say("A human weakling, not much more.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("My people are divided in castes in these times, until they comprehend that only the way of the Kuridai can save us all.");
      continue;
    }
    if(this.matches(input, "dwarfs")) {
      this.say("We might use the shelter earth and hills provide us, but their obsession for metal is a waste of time.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("They are useful ... and better stay useful.");
      continue;
    }
    if(this.matches(input, "troll")) {
      this.say("Like all inferior races they can be at least used for something good. The other castes are just jealous about our use of them.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("It's one of the more useful concepts we can learn from the other races.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("Arrogant bastards, but they wield quite powerful magics.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("We are the heart of the elven society. We forge, we build, and we don't allow our people to be pushed around.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("Confused cowards. With all their skill they still tend to hide and run. What a waste.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("Even more undecided then the deraisim.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("Dreamers are of no practical use. I don't mourn their demise.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Even if he'd walk through the town above the other castes won't see the necessity to follow OUR way.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("I have no use for the treething. I worship Mortiur, the ravager, of course.");
      continue;
    }
    if(this.matches(input, "mortiur")) {
      this.say("The celestial paladin of revenge. He was one of the greatest elven wariors of all times.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("I still doubt it exists.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News are confidential and not your business.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I mastered some spells of battle.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Druids' magic is too peaceful for my taste.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("I have seen human sorcerers doing some impressive things ... before they died.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("I don't sell such stuff.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("I teach the spells 'Light Magic Missile', 'Heavy Magic Missile', 'Fireball', 'Great Fireball', 'Fire Bomb', and 'Explosion'.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Shut up! Can't you see that I am talking?!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Asha Thrazi.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Asha Thrazi.");
}

export { NPCScript };
