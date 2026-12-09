import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { SpellTeacher } from "#npc/npc-trait-spell.js";
import { Trader } from "#npc/npc-trait-trader.js";
import { PLAYER_SPELL } from "#data/player-spells/definitions.js";
import { VOCATION } from "#player/vocation.js";

// Every spell he teaches, by the word he is asked for it
const SPELLS = new Map([
  [ "find person", {
    "id": PLAYER_SPELL.FIND_PERSON,
    "name": "Find Person",
    "price": 80,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "create food", {
    "id": PLAYER_SPELL.FOOD,
    "name": "Food",
    "price": 150,
    "magicLevel": 0,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "intense healing", {
    "id": PLAYER_SPELL.INTENSE_HEALING,
    "name": "Intense Healing",
    "price": 350,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure arrow", {
    "id": PLAYER_SPELL.CONJURE_ARROW,
    "name": "Conjure Arrow",
    "price": 450,
    "magicLevel": 2,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "heavy magic missile", {
    "id": PLAYER_SPELL.HEAVY_MAGIC_MISSILE_RUNE,
    "name": "Heavy Magic Missile",
    "price": 600,
    "magicLevel": 3,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "magic shield", {
    "id": PLAYER_SPELL.MANA_SHIELD,
    "name": "Magic Shield",
    "price": 450,
    "magicLevel": 4,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "fireball", {
    "id": PLAYER_SPELL.FIREBALL_RUNE,
    "name": "Fireball",
    "price": 800,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure poisoned arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "poison arrow", {
    "id": PLAYER_SPELL.CONJURE_POISONED_ARROW,
    "name": "Poisoned Arrow",
    "price": 700,
    "magicLevel": 5,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "destroy field", {
    "id": PLAYER_SPELL.DESTROY_FIELD_RUNE,
    "name": "Destroy Field",
    "price": 350,
    "magicLevel": 6,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "ultimate healing", {
    "id": PLAYER_SPELL.ULTIMATE_HEALING,
    "name": "Ultimate Healing",
    "price": 1000,
    "magicLevel": 8,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "conjure explosive arrow", {
    "id": PLAYER_SPELL.CONJURE_EXPLOSIVE_ARROW,
    "name": "Explosive Arrow",
    "price": 1000,
    "magicLevel": 10,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "invisible", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN ]
  } ],
  [ "invisibility", {
    "id": PLAYER_SPELL.INVISIBLE,
    "name": "Invisible",
    "price": 1000,
    "magicLevel": 15,
    "vocations": [ VOCATION.PALADIN ]
  } ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dario's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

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

    // Only paladins hear his spell talk
    if(player.getVocation().isBaseVocation(VOCATION.PALADIN)) {
      if(this.matches(input, "rune", "spell")) {
        this.say("I sell 'Light Magic Missile', 'Heavy Magic Missile', 'Fireball' and 'Destroy Field'.");
        continue;
      }
      if(this.matches(input, "instant", "spell")) {
        this.say("I sell healing spells, supply spells and support spells. Which of these interests you most?");
        continue;
      }
      if(this.matches(input, "healing", "spell")) {
        this.say("In this category I have 'Light Healing', 'Intense Healing', 'Ultimate Healing' and 'Antidote'.");
        continue;
      }
      if(this.matches(input, "supply", "spell")) {
        this.say("In this category I have 'Food', 'Conjure Arrow', 'Poisoned Arrow' and 'Explosive Arrow'.");
        continue;
      }
      if(this.matches(input, "support", "spell")) {
        this.say("In this category I have 'Find Person', 'Light', 'Great Light', 'Magic Shield' and 'Invisible'.");
        continue;
      }
      if(this.matches(input, "spell")) {
        this.say("I can teach you rune spells and instant spells. What kind of spell do you wish to learn? You can also tell me for which magic level you would like to learn a spell, if you prefer that.");
        return this.levelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.levelState;
      }

    }

    if(this.matches(input, "name")) {
      this.say("I am Dario of Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the master archer of the arena. I train distance fighters and sell them equipment.");
      continue;
    }
    if(this.matches(input, "offer")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is unimportant to me.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple is somewhere south at the coast.");
      continue;
    }
    if(this.matches(input, "arkhothep")) {
      this.say("The pharaoh seems to be mighty beyond imagination.");
      continue;
    }
    if(this.matches(input, "ashmunrah")) {
      this.say("There was some fighting long ago. The old pharaoh lost his power to his son Arkhothep.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Scarabs are dangerous. They are quick, resistant to poison and theis shells are hard as steel.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("I travel a lot to see everything. For now I settle here for some time.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("I was there some time ago. It was lovely and reminded me of my home Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is too crowded for my taste.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("I think Edron is quite typical for a human settlement.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("I did not like the greedy attitude of the people there.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("The small people are too hectic and greedy. They don't understand the harmony of nature.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Sometimes I miss my brethren and sisters. But for now I want to see the world and travel around.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This continent is hard and challenging. I like challenges.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("The city seemed a bit dull and peacefull to me, so I left for Ankrahmun.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("You should ask about him in Darashia. People there talked a lot about him.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("Ankrahmun is unlike any other city I've seen. Sometimes it gives me shivers ... on the other hand it makes me stay on guard and feel alive, despite the undeath cult.");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "uthun") || this.matches(input, "akh", "rah", "uthun") || this.matches(input, "akh") || this.matches(input, "rah")) {
      this.say("I don't care for this human concepts.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("I don't understand this cult yet. Just ask around and people will tell you.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("People who fight here do it on their own choice. So I don't care.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("Under the palace are crypts, full of minor undead and creatures that have failed the pharaoh. He allows everyone to slay them as they see it fit.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "goods")) {
      this.say("I am selling bows, crossbows, and ammunition. Do you need anything?");
      continue;
    }
    if(this.matches(input, "ammo") || this.matches(input, "ammunition")) {
      this.say("Do you need arrows for a bow, or bolts for a crossbow?");
      continue;
    }
    if(this.matches(input, "sell", "bow")) {
      this.say("I don't buy used bows.");
      continue;
    }
    if(this.matches(input, "sell", "crossbow")) {
      this.say("I don't buy used crossbows.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to paladins.");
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

    if(this.matches(input, "rune", "spell")) {
      this.say("I sell 'Light Magic Missile', 'Heavy Magic Missile', 'Fireball' and 'Destroy Field'.");
      return this.baseState;
    }
    if(this.matches(input, "instant", "spell")) {
      this.say("I sell healing spells, supply spells and support spells. Which of these interests you most?");
      return this.baseState;
    }
    if(this.matches(input, "level")) {
      this.say("For which magic level would you like to learn a spell?");
      continue;
    }
    if(this.matches(input, "0")) {
      this.say("For magic level 0 I have 'Find Person', 'Light' and 'Food'.");
      continue;
    }
    if(this.matches(input, "1")) {
      this.say("For magic level 1 I have 'Light Healing' and 'Light Magic Missile'.");
      continue;
    }
    if(this.matches(input, "2")) {
      this.say("For magic level 2 I have 'Antidote', 'Intense Healing' and 'Conjure Arrow'.");
      continue;
    }
    if(this.matches(input, "3")) {
      this.say("For magic level 3 I have 'Great Light' and 'Heavy Magic Missile'.");
      continue;
    }
    if(this.matches(input, "4")) {
      this.say("For magic level 4 I have 'Magic Shield'.");
      continue;
    }
    if(this.matches(input, "5")) {
      this.say("For magic level 5 I have 'Fireball' and 'Poisoned Arrow'.");
      continue;
    }
    if(this.matches(input, "6")) {
      this.say("For magic level 6 I have 'Destroy Field'.");
      continue;
    }
    if(this.matches(input, "8")) {
      this.say("For magic level 8 I have 'Ultimate Healing'.");
      continue;
    }
    if(this.matches(input, "10")) {
      this.say("For magic level 10 I have 'Explosive Arrow'.");
      continue;
    }
    if(this.matches(input, "15")) {
      this.say("For magic level 15 I have 'Invisible'.");
      continue;
    }

      this.say("Sorry, I have only spells for magic level 0 to 6, 8, 10 and 15.");

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`In a few moment I will have my attention ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
