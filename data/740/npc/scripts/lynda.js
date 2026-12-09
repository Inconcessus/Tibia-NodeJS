import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const DONATION = 15;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lynda's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healBurn = function(player) {
  return "You are burning, my child. I will help you.";
}

NPCScript.prototype.healPoison = function(player) {
  return "You are poisoned, my child. I will help you.";
}

NPCScript.prototype.healWounds = function(player) {
  return "You are hurt, my child. I will heal your wounds.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome in the name of the gods, pilgrim ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}. May the gods guard you, my child!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "heal") || this.matches(input, "help")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "sin") || this.matches(input, "sins")) {
      this.say("Do you whish to confess your sins?");
      return this.confessionState;
    }
    if(this.matches(input, "god") || this.matches(input, "gods")) {
      this.say("The gods of good guard us and guide us, the gods of evil want to destroy us and steal our souls!");
      return this.pantheonState;
    }
    if(this.matches(input, "gold") || this.matches(input, "money") || this.matches(input, "donation")) {
      this.say("Do you want to make a donation?");
      return this.donationState;
    }
    if(this.matches(input, "marriage") || this.matches(input, "ceremony")) {
      this.say("You want me to initiate a marriage ceremony?");
      return this.ceremonyState;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPIRITUAL_SHIELDING)) {
        this.say("I see you received the spiritual shielding in the whiteflower temple south of Thais.");
      } else {
        this.say("You can receive the spiritual shielding in the whiteflower temple south of Thais.");
      }
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPARK_OF_THE_PHOENIX)) {
        this.say("I an sense that the spark of the phoenix already was given to you by the dwarven priests of earth and fire in Kazordoon.");
      } else {
        this.say("The spark of the phoenix is given by the dwarven priests of earth and fire in Kazordoon.");
      }
      continue;
    }
    if(this.matches(input, "embrace")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_EMBRACE_OF_TIBIA)) {
        this.say("I can sense the druids north of Carlin provided you with the embrace of tibia.");
      } else {
        this.say("The druids north of Carlin can provide you with the embrace of tibia.");
      }
      continue;
    }
    if(this.matches(input, "fire", "suns") || this.matches(input, "suns")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_FIRE_OF_THE_SUNS)) {
        this.say("I can see you recieved the blessing of the two suns in the suntower near Ab'Dendriel .");
      } else {
        this.say("Ask for the blessing of the two suns in the suntower near Ab'Dendriel .");
      }
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_WISDOM_OF_SOLITUDE)) {
        this.say("I can sense you already talked to the hermit Eremo on the isle of Cormaya and recieved this blessing.");
      } else {
        this.say("Talk to the hermit Eremo on the isle of Cormaya about this blessing.");
      }
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a priest of the great pantheon.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, I had no enlightening visions lately.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say(`My name is Lynda. And the spirits tell me that you are ${player.getName()}.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world of Tibia is the creation of the gods.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine, the gods are with me.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("The grace of the gods must be earned, not bought!");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life is a gift of the gods, honor life and don't destroy it.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("The things I know about our citizens are confidential.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("He is a follower of evil. May the gods punish him.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("King Tibianus is our benevolent sovereign.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("They are creatures of the gods of evil!");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("It is my mission to spread knowledge about the gods.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("It is MY mission to teach, it is YOUR mission to fight!");
      continue;
    }
    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "blessing")) {
      this.say("There are five different blessings available in five sacred places. These blessings are: the spiritual shielding, the spark of the phoenix, the embrace of tibia, the fire of the suns and the wisdom of solitude.");
      continue;
    }
    if(this.matches(input, "sacred", "places")) {
      this.say("Just ask in which of the five blessings you are interested in.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is a favourite of the gods of evil and one of the champions of evil.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("This fabled weapon was lost in ancient times. If someone found it, this person would be nearly invincible.");
      continue;
    }
    if(this.matches(input, "fardos")) {
      this.say("Fardos is the creator, the great obsever. He is our caretaker.");
      continue;
    }
    if(this.matches(input, "uman")) {
      this.say("Uman is the positive aspect of magic. He brings us the secrets of the arcane arts.");
      continue;
    }
    if(this.matches(input, "suon")) {
      this.say("Suon is the lifebringing sun. He observes the creation with love.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Crunor, the great tree, is the father of all plantlife. He is a prominent god for many druids.");
      continue;
    }
    if(this.matches(input, "nornur")) {
      this.say("Nornur is the mysterious god of fate. Who knows if he is its creator or just a chronist?");
      continue;
    }
    if(this.matches(input, "bastesh")) {
      this.say("Bastesh, the deep one, is the goddess of the sea and its creatures.");
      continue;
    }
    if(this.matches(input, "kirok")) {
      this.say("Kirok, the mad one, is the god of scientists and jesters.");
      continue;
    }
    if(this.matches(input, "toth")) {
      this.say("Toth, lord of death, is the keeper of the souls, the guardian of the afterlife.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("Banor, the heavenly warrior, is the patron of all fighters against evil. He is the gift of the gods to inspire humanity.");
      continue;
    }
    if(this.matches(input, "tibiasula")) {
      this.say("Tibiasula lost her life, but out of her essence the world was created.");
      continue;
    }
    if(this.matches(input, "sula")) {
      this.say("Sula is the essence of the elemental power of water.");
      continue;
    }
    if(this.matches(input, "air")) {
      this.say("Air is one of the primal elemental forces, sometimes worshipped by tribal shamans.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("Fire is one of the primal elemental forces, sometimes worshipped by tribal shamans.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth is the destructive aspect of magic. He is the deceiver and the thief of souls.");
      continue;
    }
    if(this.matches(input, "fafnar")) {
      this.say("Fafnar is the scorching sun. She observes the creation with hate and jealousy.");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("Brog, the raging one, is the great destroyer. The berserk of darkness.");
      continue;
    }
    if(this.matches(input, "urgith")) {
      this.say("The bonemaster Urgith is the lord of the undead and keeper of the damned souls.");
      continue;
    }
    if(this.matches(input, "archdemons")) {
      this.say("The demons are followers of Zathroth. The cruelest are known as the ruthless seven.");
      continue;
    }
    if(this.matches(input, "ruthless", "seven")) {
      this.say("I dont want to talk about that subject!");
      continue;
    }

  }

}

NPCScript.prototype.confessionState = function*() {

  if(!this.isConfirmation(yield)) {
    this.say("As you wish.");
    return this.baseState;
  }

  this.say("So tell me what shadows your soul, my child.");
  yield;
  this.say("Meditate on that and pray for your soul.");

  return this.baseState;

}

NPCScript.prototype.pantheonState = function*() {

  let input = yield;

  if(this.matches(input, "good")) {
    this.say("The gods we call the good ones are Fardos, Uman, the Elements, Suon, Crunor, Nornur, Bastesh, Kirok, Toth, and Banor.");
    return this.baseState;
  }
  if(this.matches(input, "tibia")) {
    this.say("Tibia is the essence of the elemental power of earth.");
    return this.baseState;
  }
  if(this.matches(input, "evil")) {
    this.say("The gods we call the evil ones are Zathroth, Fafnar, Brog, Urgith, and the Archdemons!");
    return this.baseState;
  }

  return this.baseState;

}

NPCScript.prototype.donationState = function*({ player }) {

  let input = yield;

  if(input === "no") {
    this.say("As you wish.");
    return this.baseState;
  }

  if(input !== "yes") {
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, DONATION)) {
    this.say("Dont be ashamed, but you lack the gold.");
    return this.baseState;
  }

  this.say("May the gods bless you!");
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return this.baseState;

}

NPCScript.prototype.isVow = function(input) {
  return input === "yes" || input === "i will";
}

NPCScript.prototype.ceremonyState = function*() {

  if(!this.isVow(yield)) {
    this.say("Perhaps another time. Marriage isn't a step one should consider without love in the heart.");
    return this.baseState;
  }

  this.say("In the Name of the Gods of good, I ask thee, if both of you are prepared and ready!");

  while(!this.isVow(yield)) {
    // The source has no catch-all response in this topic.
  }

  this.say("Silence please! I hereby invoke the attention of the eternal powers looking over our souls and lives. May the gods bless us!");
  gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.LOSEENERGY);

  return this.vowState;

}

NPCScript.prototype.vowState = function*({ player }) {

  while(!this.matches(yield, "may the gods bless us")) {
    // Only the invocation written in the source advances the ceremony.
  }

  if(player.getSex().isFemale()) {
    this.say(`I ask thee, ${player.getName()}, will you honor your groom and stay at his side even in the darkest hours life could bring upon you?`);
  } else {
    this.say(`I ask thee, ${player.getName()}, will you honor your bride and stay at her side even in the darkest hours life could bring upon you?`);
  }

  while(!this.isVow(yield)) {
    // The source has no catch-all response in this topic.
  }

  if(player.getSex().isFemale()) {
    this.say("So by the powers of the gods your soul is now bound to your groom. Groom, step forward and tell me to whom your heart belongs!");
  } else {
    this.say("So by the powers of the gods your soul is now bound to your bride. Bride, step forward and tell me to whom your heart belongs!");
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  return null;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}! Please be patient, my child.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("May the gods be with you!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("May the gods be with you!");
}

export { NPCScript };
