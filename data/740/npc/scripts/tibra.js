import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";

const DONATION = 15;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Tibra, the priestess of the great pantheon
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

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking that bad. Sorry, I need my powers for cases more severe than yours.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome in the name of the gods, pilgrim ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}. May the gods be with you to guard and guide you, my child!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Healing, a confession, a donation, the pantheon, and the wedding she presides over
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "heal") || this.matches(input, "help")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "sin") || this.matches(input, "sins")) {
      this.say("Do you wish to confess your sins, my chilid?");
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
    if(this.matches(input, "marriage", "ceremony")) {
      this.say("So you want me to initate a marriage ceremony?");
      return this.ceremonyState;
    }
    if(this.matches(input, "job")) {
      this.say("I am a priest of the great pantheon.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, worldly matters are of no concern to me.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say(`My name is Tibra. Your soul tells me that you are ${player.getName()}`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world of Tibia is the creation of the gods.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine, the gods give me hope and comfort.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("The grace of the gods must be earned, it cannot be bought!");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("The teachings of Crunor tell us to honor life and not to harm it.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("The things we priests know about the citizens are confidential.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Only a man can fall as low as he did. His soul rotted away already.");
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("Queen Eloise is wise to listen to the proposals of the druidic followers of Crunor.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Remind: Not everything you call monster is evil to the core!");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("It is my mission to bring the teachings of the gods to everyone.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("It is MY mission to teach, it is YOUR mission to fight!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The fallen one should be mourned, not feared.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("The mythical blade was hidden in ancient times. Its said that powerful wards protect it.");
      continue;
    }
    if(this.matches(input, "graveyard") || this.matches(input, "crypt") || this.matches(input, "mausoleum")) {
      this.say("There's something strange in its neighbourhood. But whom we gonna call for help if not the gods?");
      continue;
    }
    if(this.matches(input, "fardos")) {
      this.say("Fardos is the creator. The great obsever. He is our caretaker.");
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
      this.say("Toth, Lord of Death, is the keeper of the souls, the guardian of the afterlife.");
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
      this.say("Zathroth is the destructive aspect of magic. He is the deciver and the thief of souls.");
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

  /*
   * NPCScript.confessionState
   * She hears the sin out and sends the sinner off to think about it
   */

  if((yield) !== "yes") {
    this.say("As you wish.");
    return this.baseState;
  }

  this.say("So tell me, what shadows your soul, my child.");

  yield;

  this.say("Meditate on that and pray for your soul.");

  return this.baseState;

}

NPCScript.prototype.pantheonState = function*() {

  /*
   * NPCScript.pantheonState
   * Which gods stand on which side, for whoever asks after the two of them
   */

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

  /*
   * NPCScript.donationState
   * The temple takes what is offered, and forgives whoever cannot pay
   */

  let input = yield;

  if(input === "no") {
    this.say("As you wish.");
    return this.baseState;
  }

  if(input !== "yes") {
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, DONATION)) {
    this.say("Don't be ashamed, but you lack the gold.");
    return this.baseState;
  }

  this.say("May the gods bless you!");
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return this.baseState;

}

NPCScript.prototype.isVow = function(input) {

  /*
   * NPCScript.isVow
   * The ceremony accepts a plain yes and the words the couple are supposed to say
   */

  return input === "yes" || input === "i will";

}

NPCScript.prototype.ceremonyState = function*() {

  /*
   * NPCScript.ceremonyState
   * The wedding she reads: she asks the couple whether they are ready before she invokes anything
   */

  if(!this.isVow(yield)) {
    this.say("Perhaps another time, marriage isn't a step one should consider without love in the heart.");
    return this.baseState;
  }

  this.say("In the name of the Gods of good, I ask thee, if both of you are prepared and ready!");

  while(!this.isVow(yield)) {
    // She waits for the answer: the source has no other way out of this topic
  }

  this.say("Silence, please! I hereby invoke the attention of the eternal Powers looking over our souls and lives. May the gods bless us!");
  gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.LOSEENERGY);

  return this.vowState;

}

NPCScript.prototype.vowState = function*({ player }) {

  /*
   * NPCScript.vowState
   * The vow of the partner standing in front of her, after which she calls the other one forward
   */

  while(!this.matches(yield, "may the gods bless us")) {
    // Only the couple's own words move the ceremony on
  }

  if(player.getSex().isFemale()) {
    this.say(`I ask thee ${player.getName()}, will you honor your groom and stay at his side even in the darkest hours live could bring upon you?`);
  } else {
    this.say(`I ask thee ${player.getName()}, will you honor your bride and stay at her side even in the darkest hours live could bring upon you?`);
  }

  while(!this.isVow(yield)) {
    // She waits for the vow itself
  }

  if(player.getSex().isFemale()) {
    this.say("So by the powers of the gods your soul is now bound to your groom. Groom, step forward and tell me to whom your heart belongs!");
  } else {
    this.say("So by the powers of the gods your soul is now bound to your bride. Bride, step forward and tell me to whom your heart belongs!");
  }

  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.DRAWBLOOD);

  return null;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}, please be patient and wait a moment, my child.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("May the gods guard you!");
}
NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
