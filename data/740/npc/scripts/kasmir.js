import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const DONATION = 15;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kasmir's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healBurn = function(player) {
  return "You are burning, pilgrim. I will help you.";
}

NPCScript.prototype.healPoison = function(player) {
  return "You are poisoned, pilgrim. I will help you.";
}

NPCScript.prototype.healWounds = function(player) {
  return "You are hurt, pilgrim. I will heal your wounds.";
}

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking so bad. Sorry, I need my powers for cases more severe than yours.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`May Daraman enlighten you ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}. May Daraman's all-seeing eye watch your travels!`);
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
      this.say("I am a chosen of Daraman.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Don't look for news when you don't know the past.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("Kasmir Ibn Darasir.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("The world is only a portal the gods created to allow our ascension to heaven.");
      continue;
    }
    if(this.matches(input, "ascension") || this.matches(input, "heaven")) {
      this.say("Daraman had a vision that all mortals are able to ascend to heaven, becoming celestial beings.");
      continue;
    }
    if(this.matches(input, "celestial")) {
      this.say("By enhancing one's soul a mortal can ascend to heaven. If you are not prepared to ascend, you are bound to this world by reincarnation.");
      continue;
    }
    if(this.matches(input, "reincarnation")) {
      this.say("If your soul is not strong and purified, you will not ascend but return to life on death, even losing strength in the process.");
      continue;
    }
    if(this.matches(input, "necromancer")) {
      this.say("Undeath is even worse than reincarnation. Those souls are nothing but a rotting mockery of a soul on the path of ascension.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman travelled the world and learned the secrets of the ancients. At last he learned the secret of ascension and founded his philosophy.");
      continue;
    }
    if(this.matches(input, "soul")) {
      this.say("The soul was made by the gods and therefore is divine. So by enhancing its divinity it can become more like the image of its creators.");
      continue;
    }
    if(this.matches(input, "philosophy")) {
      this.say("Daraman led his followers to this promised land to follow his teachings. It was named Darama after him later.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("This land is harsh and challenging. It's far away from temptations and delusions. Here Daraman's people can concentrate on themselves.");
      continue;
    }
    if(this.matches(input, "how", "are", "you")) {
      this.say("Thank you, I'm fine and my soul is strong.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("Go to the bazaar if you are interested in worldly wealth.");
      continue;
    }
    if(this.matches(input, "god") || this.matches(input, "gods")) {
      this.say("The gods are in heaven and far away. You are here. So concentrate on your soul and take care for it on your own.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life is divine though not without flaws.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("The people are too concerned about the illusions of the moment and care less and less about Daraman's philosophy.");
      continue;
    }
    if(this.matches(input, "caliph")) {
      this.say("The caliph is heavily involved in the affairs in the world, but one has to make this sacrifice for the welfare of all.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("They misuse their god given souls for evil and must be destroyed.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "mission")) {
      this.say("Your quest should be to prepare your soul for ascension.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("Fight is unavoidable sometimes. Make sure only your body is hurt but not your soul.");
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
      this.say("His soul is corrupted beyond any hope for ascension.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Your greed for such items can easily corrupt your soul.");
      continue;
    }
    if(this.matches(input, "fardos")) {
      this.say("Fardos is the creator. It was his work that we possess divine souls.");
      continue;
    }
    if(this.matches(input, "uman")) {
      this.say("Uman is the positive aspect of magic. His powers flow through each Tibian, making us his children.");
      continue;
    }
    if(this.matches(input, "suon")) {
      this.say("Suon is the sun. He watches our ascension.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Crunor is the force of life and part of our all being.");
      continue;
    }
    if(this.matches(input, "nornur")) {
      this.say("Nornur is the mysterious god of fate. Daraman taught us that he is the judge who allows ascension.");
      continue;
    }
    if(this.matches(input, "bastesh")) {
      this.say("Bastesh is the goddess of the seas, and deep as the see is our soul, indeed.");
      continue;
    }
    if(this.matches(input, "kirok")) {
      this.say("Kirok is called the mad one. He gifted us with the creativity to achive our ascension.");
      continue;
    }
    if(this.matches(input, "toth")) {
      this.say("Toth is the final judge. The unworthy are condemened to reincarnation.");
      continue;
    }
    if(this.matches(input, "banor")) {
      this.say("Banor is the very proof that ascension is possible.");
      continue;
    }
    if(this.matches(input, "tibiasula")) {
      this.say("Though this entity is dead, Tibiasula's energy is present in all of us.");
      continue;
    }
    if(this.matches(input, "sula")) {
      this.say("Sula is the raw force of water.");
      continue;
    }
    if(this.matches(input, "air")) {
      this.say("Air is without true mind and meaning.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("Fire is without true mind and meaning.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth is the corruptor of souls who does not want mortals to ascend and become more like him.");
      continue;
    }
    if(this.matches(input, "fafnar")) {
      this.say("Fafnar is a test for our endurance and dilligence.");
      continue;
    }
    if(this.matches(input, "brog")) {
      this.say("Brog's hot blood is in our veins, tempting us and distracting us from improvement of our souls.");
      continue;
    }
    if(this.matches(input, "urgith")) {
      this.say("The bonemaster is strong in the ruins of Drefia. There you can test the braveness of your soul ... or lose it to his minions.");
      continue;
    }
    if(this.matches(input, "archdemons") || this.matches(input, "ruthless", "seven")) {
      this.say("They are soulless and therefore without true power in the end.");
      continue;
    }

  }

}

NPCScript.prototype.confessionState = function*() {

  if(!this.isConfirmation(yield)) {
    this.say("As you wish.");
    return this.baseState;
  }

  this.say("So what does trouble your soul, pilgrim?");
  yield;
  this.say("Meditate on that and try harder to improve soul.");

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
    this.say("Don't be ashamed, but you lack the gold.");
    return this.baseState;
  }

  this.say("May Daraman guide your quest for ascension.");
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
    this.say(`I ask thee, ${player.getName()}, will you honor your groom and stay at his side even in the darkest hours live could bring upon you?`);
  } else {
    this.say(`I ask thee, ${player.getName()}, will you honor your bride and stay at her side even in the darkest hours live could bring upon you?`);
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
  this.say(`May Daraman fulfill you with patience, ${player.getName()}. Wait please.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Gone like a Djinn...");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Gone like a Djinn...");
}

export { NPCScript };
