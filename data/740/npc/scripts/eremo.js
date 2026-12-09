import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { WAYPOINTS } from "#data/world/waypoints.js";
import { Travel } from "#npc/npc-trait-travel.js";
import { TravelRoutes } from "#npc/npc-travel-routes.js";
import { VOCATION } from "#player/vocation.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "enchant staff", {
    "id": PLAYER_SPELL.ENCHANT_STAFF,
    "name": "Enchant Staff",
    "price": 2000,
    "magicLevel": 22,
    "vocations": [ VOCATION.SORCERER ],
    "wrongVocation": "I am sorry but this spell is only for master sorcerers."
  } ],
  [ "challenge", {
    "id": PLAYER_SPELL.CHALLENGE,
    "name": "Challenge",
    "price": 2000,
    "magicLevel": 4,
    "vocations": [ VOCATION.KNIGHT ],
    "wrongVocation": "I am sorry but this spell is only for elite knights."
  } ],
  [ "wild growth", {
    "id": PLAYER_SPELL.WILD_GROWTH,
    "name": "Wild Growth",
    "price": 2000,
    "magicLevel": 13,
    "vocations": [ VOCATION.DRUID ],
    "wrongVocation": "I am sorry but this spell is only for elder druids."
  } ],
  [ "power bolt", {
    "id": PLAYER_SPELL.CONJURE_POWER_BOLT,
    "name": "Power Bolt",
    "price": 2000,
    "magicLevel": 14,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I am sorry but this spell is only for royal paladins."
  } ],
  [ "conjure power bolt", {
    "id": PLAYER_SPELL.CONJURE_POWER_BOLT,
    "name": "Power Bolt",
    "price": 2000,
    "magicLevel": 14,
    "vocations": [ VOCATION.PALADIN ],
    "wrongVocation": "I am sorry but this spell is only for royal paladins."
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Eremo's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

const ROUTES = new TravelRoutes(new Map([
  [ "pemaret", {
    "port": "Pemaret",
    "destination": WAYPOINTS.BOAT_CORMAYA,
    "fare": 0,
    "level": 0,
    "premium": false,
    "blockedByCombat": true,
  } ]
]));

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellEligible = function(player, spellOffer) {
  return SpellTeacher.prototype.learnSpellEligible.call(this, player, spellOffer)
    && player.isPremium()
    && player.hasPromotion();
}

NPCScript.prototype.learnSpellUnavailable = function(player, spellOffer) {
  return spellOffer.wrongVocation;
}

NPCScript.prototype.learnSpellOffer = function(player, spellOffer) {
  return `Do you want to learn the spell '${spellOffer.name}' for ${spellOffer.price} gold?`;
}

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "Fine. Do as you please.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `You must be have magic level ${spellOffer.magicLevel}  or better to learn this spell.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Oh. You do not have enough money.";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "Here you are. Look in your spellbook for the pronounciation of this spell.";
}

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

// Composed behaviour: passage travel
Object.assign(NPCScript.prototype, Travel.prototype);

NPCScript.prototype.travelOffer = function(player, travelOffer) {
  return "Should I teleport you back to Pemaret?";
}

NPCScript.prototype.travelDecline = function(player, travelOffer) {
  return "Maybe later.";
}

NPCScript.prototype.travelBlocked = function(player, travelOffer) {
  return "Your soul is imbalanced by death and murder. Try again after you regained your balance!";
}

NPCScript.prototype.travelSuccess = function(player, travelOffer) {
  return "Here you go!";
}

// He only teaches the four promotion spells, and only to somebody who still holds the promotion
NPCScript.prototype.tradeSuccess = function(player, item) {
  return "Thank you. Use it wisely.";
}

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "Sorry, you do not have enough gold.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "Maybe another time.";
}

NPCScript.prototype.tradeDeclineSell = NPCScript.prototype.tradeDecline;

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "Sorry, you do not own one.";
}

NPCScript.prototype.onFocus = function(player) {

  if(player.isPremium() && player.getVocation().isPromoted()) {
    this.say(`Welcome to my little garden, humble ${player.getName()}!`);
    return;
  }

  this.say(`Welcome to my little garden, adventurer ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Shouldn't I teleport you back to Pemaret?");
}

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * The hermit of Cormaya, who receives nobody and one parcel
   */

  let { player } = context;

  while(true) {

    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    if(this.matches(input, "spell")) {
      if(player.isPremium() && player.getVocation().isPromoted()) {
        this.say("I can teach 'Enchant Staff' to sorcerers, 'Challenge' to knights, 'Wild Growth' to druids, and 'Power Bolt' to paladins.");
      } else {
        this.say("I am sorry, but you are not promoted yet.");
      }
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      this.say("I can provide you with the wisdom of solitude. But you will have to sacrifice 10.000 gold to receive it. Are you still interested?");
      return this.wisdomBlessingState;
    }
    if(this.matches(input, "teleport") || this.matches(input, "pemaret") || this.matches(input, "back") || this.matches(input, "cormaya") || this.matches(input, "edron")) {
      return this.pemaretState;
    }
    if(this.matches(input, "name")) {
      this.say("I am Eremo, an old man who has seen many things.");
      continue;
    }
    if(this.matches(input, "job") || this.matches(input, "offer") || this.matches(input, "magic")) {
      this.say("I teach some spells, provide one of the five blessings, and sell some amulets.");
      continue;
    }
    if(this.matches(input, "island") || this.matches(input, "isle") || this.matches(input, "garden")) {
      this.say("I have retired from my adventures to this place.");
      continue;
    }
    if(this.matches(input, "adventure") || this.matches(input, "thing")) {
      this.say("I explored dungeons, I walked through deserts, I sailed on the seas and climbed up on many a mountain.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("A great world full of magic and wonder.");
      continue;
    }
    if(this.matches(input, "amulet")) {
      this.say("I've collected quite a few protection amulets, and some amulets of loss as well. Also, I'm interested in buying broken amulets.");
      continue;
    }
    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "blessing")) {
      this.say("There are five different blessings available in five sacred places. These blessings are: the spiritual shielding, the spark of the phoenix, the embrace of Tibia, the fire of the suns and the wisdom of solitude.");
      continue;
    }
    if(this.matches(input, "sacred", "places")) {
      this.say("Just tell me in which of the five blessings you are interested.");
      continue;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      this.say(" You can receive the spiritual shielding in the whiteflower temple south of Thais.");
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      this.say("The spark of the phoenix will be given to you by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "embrace")) {
      this.say("The druids north of Carlin will provide you with the embrace of Tibia.");
      continue;
    }
    if(this.matches(input, "fire") || this.matches(input, "suns")) {
      this.say("You should ask for the blessing of the two suns in the suntower near Ab'Dendriel.");
      continue;
    }

  }

}

NPCScript.prototype.pemaretState = function*({ player }) {

  return yield* this.travelState({ player, "travelOffer": ROUTES.getOffer(player, "pemaret") });

}

NPCScript.prototype.wisdomBlessingState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Ok. As you wish.");
    return this.baseState;
  }

  BLESSINGS.grant(this, player, {
    "blessing": PLAYER_STORAGE.BLESSING_WISDOM_OF_SOLITUDE,
    "cost": 10000,
    "success": "So receive the wisdom of solitude, pilgrim",
    "poor": "Oh. You do not have enough money."
  });

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
