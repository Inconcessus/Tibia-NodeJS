import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Amanda's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the temple of Banor's blood ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Farewell, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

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
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am a humble nun.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am sister Amanda.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That's our world.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created the world and all life on it.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Our king is a religious man. A shining example.");
      continue;
    }
    if(this.matches(input, "army") || this.matches(input, "banor")) {
      this.say("Our army lives to the ideals of Banor.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("He is a pawn of evil.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Only a being loyal to Banor will wield this blade.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, I rarely have time to chat.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("If you are heavily wounded or poisoned, feel free to return for a healing.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("If you are heavily wounded or poisoned, feel free to return for a healing.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, ${player.getName()}.`);
}

export { NPCScript };
