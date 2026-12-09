import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { VOCATION } from "#player/vocation.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.KNIGHT ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.KNIGHT ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Duria's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.learnSpellDecline = function(player, spellOffer) {
  return "Maybe nexttime.";
}

NPCScript.prototype.learnSpellAlreadyKnown = function(player, spellOffer) {
  return "Youknowthatspell.";
}

NPCScript.prototype.learnSpellNoMagicLevel = function(player, spellOffer) {
  return `Nah, you havetobe magic level ${spellOffer.magicLevel} to learn this one.`;
}

NPCScript.prototype.learnSpellNoMoney = function(player, spellOffer) {
  return "Hey! Whereisyourgold?";
}

NPCScript.prototype.learnSpellSuccess = function(player, spellOffer) {
  return "Hereyouare. It's now in your spellbook, jawoll.";
}

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().getBaseVocation() === VOCATION.KNIGHT) {
    this.say(`Hiho, fellow knight ${player.getName()}!`);
  } else {
    this.say(`Hiho, visitor ${player.getName()}. Whatdoyouwant?`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Goodbye.");
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {

    let input = yield;

    if(SPELLS.has(input)) {
      context.spellOffer = SPELLS.get(input);
      return this.learnSpellState;
    }

    // Only knights hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.KNIGHT)) {
      if(this.matches(input, "instant", "spell")) {
        this.say("Can teach ye healing spells and support spells. What kind of spell you like?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category I have 'Light', 'Find Person' and 'Great Light'.");
        continue;
      }
      if(this.matches(input, "spell")) {
        this.say("Can teach ye healing spells and support spells. What kind of spell you like? Or for which magic level you want a spell?");
        return this.levelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level you want a spell?");
        return this.levelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("Iam the Highknight of the dwarfs.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Duria Steelbender, daughter of Fire, of the Dragoneaters.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Dunno.");
      continue;
    }
    if(this.matches(input, "hero")) {
      this.say("Heroes are rare in this days, jawoll.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Bah, to much plantsandstuff, to few tunnels ifyoudaskme.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Was there once. Can't handle the crime overthere.");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("Knights are proud of being dwarfs, jawoll.");
      continue;
    }
    if(this.matches(input, "vocation")) {
      this.say("Vocation, vocation, wouldratherlike a vacation.");
      continue;
    }
    if(this.matches(input, "spellbook")) {
      this.say("Sellingno spellbooks here. Do I look like a sorc?");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, selling spells only to knights, jawoll.");
      continue;
    }

  }

}

NPCScript.prototype.levelState = function*(context) {

  /*
   * NPCScript.levelState
   * Topic 2: which spells a magic level has. A category is answered and ends the level talk
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "healing", "spell")) {
      this.say("In this category I have 'Light Healing' and 'Antidote'.");
      return this.baseState;
    }
    if(this.matches(input, "support", "spell")) {
      this.say("In this category I have 'Light', 'Find Person' and 'Great Light'.");
      return this.baseState;
    }
    if(this.matches(input, "level")) {
      this.say("For which magic level you want a spell?");
      continue;
    }
    if(this.matches(input, "0")) {
      this.say("For magic level 0 I have 'Find Person' and 'Light'.");
      continue;
    }
    if(this.matches(input, "1")) {
      this.say("For magic level 1 I have 'Light Healing'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("For magic level 2 I have 'Antidote'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light'.");
      continue;
    }

      this.say("Sorry, I have only spells for magic level 0, 1, 2 and 3.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Waitaminute ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Becarefulloutthere, jawoll.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Becarefulloutthere, jawoll.");
}

export { NPCScript };
