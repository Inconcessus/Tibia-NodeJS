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
   * Initializes Ormuhn's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say("Be mourned pilgrim in flesh.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May enlightenment be your path.");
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
        this.say("I can teach you healing spells and support spells. What kind of spell do you wish to learn?");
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
        this.say("I can teach you healing spells and support spells. What kind of spell do you wish to learn? You can also tell me for which magic level you would like to learn a spell, if you prefer that.");
        return this.levelState;
      }

    }

    if(this.matches(input, "job")) {
      this.say("I am the arena master. I supervise all challenges that take place in this arena and train true fighters.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am called Ormuhn.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time only matters to you while you are mortal. Another instrument in the hands of the false gods to fool us all.");
      continue;
    }
    if(this.matches(input, "temple")) {
      this.say("The temple takes care of your Uthun. In this arena we challenge your Akh.");
      continue;
    }
    if(this.matches(input, "pharaoh")) {
      this.say("The pharaoh, our mighty leader, is an unliving god.");
      continue;
    }
    if(this.matches(input, "oldpharaoh")) {
      this.say("The pharaoh will know why he granted him a chance to ascend.");
      continue;
    }
    if(this.matches(input, "scarab")) {
      this.say("Scarabs might be sacred, but they are also a challenge. If you are able to overcome one of them, its spirit will forgive you. The everlasting sand will grant him rebirth anyway.");
      continue;
    }
    if(this.matches(input, "chosen")) {
      this.say("I am one of the chosen. To become like me you have to serve the pharaoh and his temple faithfully.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia is a place kept in the thrall of the greedy false gods. One day though our pharaoh will free Tibia and guide all of its people to ascension.");
      continue;
    }
    if(this.matches(input, "carlin") || this.matches(input, "thais") || this.matches(input, "edron") || this.matches(input, "venore")) {
      this.say("These cities are nests of corruption and lies. For those who know the treason of the false gods is almost tangible there.");
      continue;
    }
    if(this.matches(input, "kazordoon") || this.matches(input, "dwarves") || this.matches(input, "dwarfes")) {
      this.say("Dwarves are worthy warriors. Still their mortal Akh makes them prey to true death and so their lives are wasted.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel") || this.matches(input, "elves") || this.matches(input, "elfes")) {
      this.say("Elves are nothing but feeble treehuggers.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This continent will be the first to prosper under the guidance of our pharaoh.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("The people there are not totally lost to the false gods yet. Who knows? They may be saved yet.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("A mere mortal prophet. As was to be expected, his mortality blurred his visions of ascension.");
      continue;
    }
    if(this.matches(input, "ankrahmun")) {
      this.say("This is the shelter of the mortal flock who listens to the teachings of our pharaoh.");
      continue;
    }
    if(this.matches(input, "mortality")) {
      this.say("Your curse of mortality can be lifted if you only prove youself worthy in the eyes of our pharaoh.");
      continue;
    }
    if(this.matches(input, "false", "gods")) {
      this.say("These greedy reapers of souls are the true scourge of poor mortals like you. Your living Akh makes you vulnerable for their attacks. Withstand them and you will get a chance to be raised to the exalted state of undeath.");
      continue;
    }
    if(this.matches(input, "ascension")) {
      this.say("Ascension is achieved in many steps. The first and most important step is unquestioning loyal service to our pharaoh.");
      continue;
    }
    if(this.matches(input, "akh", "rah", "uthun")) {
      this.say("You should discuss such topics with our priests. I don't care too much for these matters.");
      continue;
    }
    if(this.matches(input, "akh")) {
      this.say("As far as I know this is what you would call your body. Ask a priest for further information.");
      continue;
    }
    if(this.matches(input, "undead") || this.matches(input, "undeath")) {
      this.say("We are the chosen ones.");
      continue;
    }
    if(this.matches(input, "rah")) {
      this.say("That is your so-called soul. Ask a priest for further information.");
      continue;
    }
    if(this.matches(input, "uthun")) {
      this.say("All the things you remember form your uthun. Ask a priest for further information.");
      continue;
    }
    if(this.matches(input, "mourn")) {
      this.say("Living flesh is so ... pathetic.");
      continue;
    }
    if(this.matches(input, "arena")) {
      this.say("If you wish to test your mortal Akh you are at the right place.");
      continue;
    }
    if(this.matches(input, "palace")) {
      this.say("The palace is guarded by the elite forces of the chosen.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only sell spells to knights.");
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
  this.say(`Mourned ${player.getName()}, know that I am busy.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
