import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { Condition } from "#combat/condition.js";

const DONATION = 30;
const LIFE_CRYSTAL = 2177;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lugri's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`What do you want, ${player.getName()}?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Leave now, ${player.getName()}. The gods of darkness will watch your soul!`);
}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * The necromancer under Thais, who is on nobody's round but the guild's
   */

  while(true) {
    let input = yield;

    if(this.matches(input, "gold") || this.matches(input, "money") || this.matches(input, "donation")) {
      this.say("Do you want to make a donation?");
      return this.donationState;
    }
    if(this.matches(input, "god") || this.matches(input, "gods")) {
      this.say("The gods of darkness give us the chance to reach our whole potentials, the gods of good want to capture us in eternal stasis!");
      return this.godsState;
    }
    if(this.matches(input, "death", "to", "noodles")) {
      this.say("So, I guess you bring me a magic crystal?");
      return this.crystalState;
    }
    if(this.matches(input, "job")) {
      this.say("I am a priest of Zathroth, the bringer of dark secrets.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Lugri.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("You will soon see the 'news' with your own eyes. <chuckle>");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world of Tibia is to be taken by the strongest.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("I feel the power of evil rising and enjoy that.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I am in the death business. You wouldn't like what I have to offer.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life is war. It's about survival of the fittest.");
      continue;
    }
    if(this.matches(input, "citizen") || this.matches(input, "people")) {
      this.say("The people of Tibia are sheep, so be smart and strong enough to become their wolf.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("This puny king is no threat for our master's plans.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("They are a challenge to sift the chaff from the wheat.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission") || this.matches(input, "survival") || this.matches(input, "supermacy")) {
      this.say("Aren't we all on a quest for survival and supremacy?");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("Life is an eternal fight!");
      continue;
    }
    if(this.matches(input, "slay")) {
      this.say("The weak have to be slain by the strong!");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.say("Your wounds are your problem, not mine.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("If you cant help yourself you are not worth of my assistance.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is one of Zathroth's strongest followers and wields special powers, given to him by the dark one.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Who cares?");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It's existence is just a lie to inspire hope and bravery in the hearts of the followers of good.");
      continue;
    }
    if(this.matches(input, "fardos")) {
      this.say("Fardos is the creator. He is a helpless watcher whose 'creation' is far more then he bargained for.");
      continue;
    }
    if(this.matches(input, "uman")) {
      this.say("Uman is a jealous keeper of magic. He gives only little knowledge to the mortals.");
      continue;
    }
    if(this.matches(input, "suon")) {
      this.say("Suon is one of the suns of our world. He gives his light mindlessly to the weak and the strong alike.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Crunor is a plantgod ... and plants exist to be stomped over.");
      continue;
    }
    if(this.matches(input, "nornur")) {
      this.say("Nornur fancies himself as god of fate without even understanding the ways of fate at all.");
      continue;
    }
    if(this.matches(input, "bastesh")) {
      this.say("Bastesh is so afraid that she hides in the depth of the seas.");
      continue;
    }
    if(this.matches(input, "kirok")) {
      this.say("Kirok, the mad one, is the patron of scientists and jesters, more a nuisance than a god.");
      continue;
    }
    if(this.matches(input, "toth")) {
      this.say("Toth is just the undertaker for the other 'gods of good'.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("Banor isn't a god at all, but one of their tools. It is stupidity to worship a tool, isn't it?");
      continue;
    }
    if(this.matches(input, "tibiasula")) {
      this.say("Zathroth took her life, recoginzig it was necessary for the process of creation.");
      continue;
    }
    if(this.matches(input, "sula")) {
      this.say("Sula is just the mindless elemental power of water.");
      continue;
    }
    if(this.matches(input, "air")) {
      this.say("Air is is just a mindless elemental force.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("Fire is is just a mindless elemental force.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth represents the true and unbound power of magic. He is the keeper of great secrets.");
      continue;
    }
    if(this.matches(input, "fafnar")) {
      this.say("Fafnar is the power of the sun. She burns the weak to ashes.");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("Brog, the raging one, the great destroyer, the berserk of darkness ... call him how you like, but fear his awesome power.");
      continue;
    }
    if(this.matches(input, "urgith")) {
      this.say("Urgith is the master of the undead. The bonemaster also takes care of the damned souls.");
      continue;
    }
    if(this.matches(input, "archdemons")) {
      this.say("The demons are powerful followers of Zathroth. Their leaders are known as the ruthless seven.");
      continue;
    }
    if(this.matches(input, "ruthless", "seven")) {
      this.say("Infernatil, Pumin, Verminor, Tafariel, Apocalypse, Bazir and Ashfalor.");
      continue;
    }
    if(this.matches(input, "tafariel")) {
      this.say("She is the mistress of the damned! Rewarding or torturing, it is the same for her victims!");
      continue;
    }
    if(this.matches(input, "apocalypse")) {
      this.say("It is said even speaking its TRUE name will bring total destruction to you!");
      continue;
    }
    if(this.matches(input, "pumin")) {
      this.say("He is the lord of despair.");
      continue;
    }
    if(this.matches(input, "infernatil")) {
      this.say("The incendiary of hell.");
      continue;
    }
    if(this.matches(input, "bazir")) {
      this.say("He is the great deciver, the lord of lies.");
      continue;
    }
    if(this.matches(input, "verminor")) {
      this.say("Ah, the plaguelord.");
      continue;
    }
    if(this.matches(input, "ashfalor")) {
      this.say("The right hand of Urgith. The general of the undead hordes.");
      continue;
    }
    if(this.matches(input, "pits", "inferno")) {
      this.say("After the ruthless seven conquered it, it's again a holy place for the followers of the dark path.");
      continue;
    }
    if(this.matches(input, "nightmare", "pits")) {
      this.say("That name is a disgrace. The pityful nightmare knights couldn't defend them and even lost the treasure of their order there.");
      continue;
    }
    if(this.matches(input, "goshnar")) {
      this.say("The necromant king was only defeated by the nightmare knights due to a bad twist of fate.");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("That's none of your business!");
      continue;
    }

  }

}

NPCScript.prototype.donationState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("As you wish.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, DONATION)) {
    this.say("Don't be ashamed but you lack the gold.");
    return this.baseState;
  }

  this.say("May the gods bless you!");
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  return this.baseState;

}

NPCScript.prototype.godsState = function*() {

  let input = yield;

  if(this.matches(input, "good") || this.matches(input, "light")) {
    this.say("The so called gods of good are Fardos, Uman, the elements, Suon, Crunor, Nornur, Bastesh, Kirok, Toth, and Banor.");
    return this.baseState;
  }
  if(this.matches(input, "tibia")) {
    this.say("Tibia is just the mindless elemental power of earth.");
    return this.baseState;
  }
  if(this.matches(input, "evil") || this.matches(input, "darkness")) {
    this.say("The glorious gods of darkness are Zathroth, Fafnar, Brog, Urgith, and the Archdemons.");
    return this.baseState;
  }

  return this.baseState;

}

NPCScript.prototype.crystalState = function*({ player }) {

  while(true) {
    if((yield) !== "yes" || !gameServer.world.exchangeSystem.takeItems(player, LIFE_CRYSTAL, 1)) {
      continue;
    }

    this.say("Fine. Now you get what you deserve, you fool! DIE IN AGONY!");
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.EXPLOSIONHIT);
    gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
    this.applyCondition(player, new Condition(CONST.CONDITION.BURN, 25, 9000));
    return;
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("SILENCE!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("May darkness be with you!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("May darkness be with you!");
}

export { NPCScript };
