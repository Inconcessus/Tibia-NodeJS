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
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "light", {
    "id": PLAYER_SPELL.LIGHT,
    "name": "Light",
    "price": 100,
    "magicLevel": 0,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "light healing", {
    "id": PLAYER_SPELL.LIGHT_HEALING,
    "name": "Light Healing",
    "price": 170,
    "magicLevel": 1,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "antidote", {
    "id": PLAYER_SPELL.ANTIDOTE,
    "name": "Antidote",
    "price": 150,
    "magicLevel": 2,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
  } ],
  [ "great light", {
    "id": PLAYER_SPELL.GREAT_LIGHT,
    "name": "Great Light",
    "price": 500,
    "magicLevel": 3,
    "vocations": [ VOCATION.KNIGHT, VOCATION.PALADIN ]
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
  [ "light magic missile", {
    "id": PLAYER_SPELL.LIGHT_MAGIC_MISSILE_RUNE,
    "name": "Light Magic Missile",
    "price": 200,
    "magicLevel": 1,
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
   * Initializes Asrak's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: spell teaching
Object.assign(NPCScript.prototype, SpellTeacher.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`I welcome you, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May your path be as straight as an arrow.");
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
        return this.knightLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.knightLevelState;
      }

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
        return this.paladinLevelState;
      }
      if(this.matches(input, "level")) {
        this.say("For which magic level would you like to learn a spell?");
        return this.paladinLevelState;
      }

    }

    if(this.matches(input, "job") || this.matches(input, "shop")) {
      this.say("I am the overseer of the pits and the trainer of the gladiators.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am known as Asrak the Ironhoof.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("I pledge no allegiance to any king, be it human or minotaurean.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("The city pays me well and those undisciplined gladiators need my skills and guidance badly.");
      continue;
    }
    if(this.matches(input, "gladiator") || this.matches(input, "trainer")) {
      this.say("Those wannabe fighters are weak and most of them are unable to comprehend a higher concept like the Mooh'Tah.");
      continue;
    }
    if(this.matches(input, "minotaur")) {
      this.say("In the ancient wars we lost much because of the rage. The one good thing is we lost our trust in the gods, too.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("By them we were imbued with the rage that almost costed our existence. By them we were used as pawns in wars that were not ours.");
      continue;
    }
    if(this.matches(input, "mintwallin")) {
      this.say("The city is only a shadow of what we could have accomplished without that curse of rage that the gods bestowed upon us.");
      continue;
    }
    if(this.matches(input, "rage")) {
      this.say("Rage is the legacy of Blog, the beast. To overcome it is our primal goal. The Mooh'Tah is our only hope of salvation and perfection.");
      continue;
    }
    if(this.matches(input, "guidance")) {
      this.say("Like all true minotaurean blademasters I am a warrior-philosopher of the Mooh'Tah.");
      continue;
    }
    if(this.matches(input, "mooh", "tah", "master") || this.matches(input, "warrior", "philosopher")) {
      this.say("Mooh'Tah masters are the epitome of the minotaurean warrior-philosophers. Full in control, free of rage, focused in perfect harmony with their actions.");
      continue;
    }
    if(this.matches(input, "mooh", "tah")) {
      this.say("The Mooh'Tah teaches us control. It provides you with weapon, armor, and shield. It teaches you harmony and focus.");
      continue;
    }
    if(this.matches(input, "harmony")) {
      this.say("There is an elegant harmony in every thing done right. If you feel the harmony of an action you can sing its song.");
      continue;
    }
    if(this.matches(input, "sing") || this.matches(input, "song")) {
      this.say("Each harmonic action has it own song. If you can sing it, you are in harmony with that action. This is where the minotaurean battlesongs come from.");
      continue;
    }
    if(this.matches(input, "battlesongs")) {
      this.say("Each Mooh'Tah master focuses his skills on the harmony of battle. He is one with the song that he's singing with his voice or at least his heart.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Your human generals are like their warriors. They lack the focus to be a true warrior.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Your human army might be big, but without skills. They are only sheep to be slaughtered.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("To rely on magic is like to cheat fate. All cheaters will find their just punishment one day, and so will he.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("If it's truly a weapon to slay gods it might be worth to be sought for.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Focus on your own life, not on that of others.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I teach worthy warriors the way of the knight.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Inferior creatures of rage, driven by their primitive urges. Only worthy to be noticed to test one's skills.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("The dungeons of your desires and fears are the only ones you really should fear and those you really have to conquer.");
      continue;
    }
    if(this.matches(input, "thanks") || this.matches(input, "thank", "you")) {
      this.say("I hope you learned something.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "training")) {
      this.say("I offer you the teachings of knighthood and the way of the paladin.");
      continue;
    }
    if(this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have")) {
      this.say("I am not a merchant, but a warrior.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Make your will your weapon, and your enemies will perish.");
      continue;
    }
    if(this.matches(input, "armor")) {
      this.say("Courage is the only armor that shields you against rage and fear, the greatest dangers you will have to face.");
      continue;
    }
    if(this.matches(input, "shield")) {
      this.say("Your confidence shall be your shield. Nothing can penetrate that defence. No emotion will let you lose your focus.");
      continue;
    }
    if(this.matches(input, "spell")) {
      this.say("Sorry, I only teach spells to knights and paladins.");
      continue;
    }

  }

}

NPCScript.prototype.knightLevelState = function*(context) {

  /*
   * NPCScript.knightLevelState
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
      this.say("For which magic level would you like to learn a spell?");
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

NPCScript.prototype.paladinLevelState = function*(context) {

  /*
   * NPCScript.paladinLevelState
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
  this.say(`Please wait in patience, young ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
