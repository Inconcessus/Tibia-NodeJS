import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Alia's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! Welcome to the temple of Carlin.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`May the gods be with you, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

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
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPIRITUAL_SHIELDING)) {
        this.say("I see you received the spiritual shielding in the whiteflower temple south of Thais.");
        continue;
      }
      this.say("You can receive the spiritual shielding in the whiteflower temple south of Thais.");
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_SPARK_OF_THE_PHOENIX)) {
        this.say("I an sense that the spark of the phoenix already was given to you by the dwarven priests of earth and fire in Kazordoon.");
        continue;
      }
      this.say("The spark of the phoenix is given by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "embrace")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_EMBRACE_OF_TIBIA)) {
        this.say("I can sense the druids north of Carlin provided you with the embrace of tibia.");
        continue;
      }
      this.say("The druids north of Carlin can provide you with the embrace of tibia.");
      continue;
    }
    if(this.matches(input, "fire", "suns") || this.matches(input, "suns")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_FIRE_OF_THE_SUNS)) {
        this.say("I can see you recieved the blessing of the two suns in the suntower near Ab'Dendriel .");
        continue;
      }
      this.say("Ask for the blessing of the two suns in the suntower near Ab'Dendriel .");
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      if(BLESSINGS.has(player, PLAYER_STORAGE.BLESSING_WISDOM_OF_SOLITUDE)) {
        this.say("I can sense you already talked to the hermit Eremo on the isle of Cormaya and recieved this blessing.");
        continue;
      }
      this.say("Talk to the hermit Eremo on the isle of Cormaya about this blessing.");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.healPlayer(context.player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm a nun, serving the gods of Tibia in this temple. I also heal wounded adventurers.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Alia.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That's where we are. The world Tibia.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Don't mention this name here.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Sorry, I can't help you with that.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("Uh, don't ask. Thats a place even the brave women of carlin don't dare to explore them!!!");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}. Ask Gorn for a watch, if you need one.`);
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Please return if you are heavily wounded or poisoned. I can heal you anytime.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Please return if you are heavily wounded or poisoned. I can heal you anytime.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}

export { NPCScript };
