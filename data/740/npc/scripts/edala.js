import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Edala's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Ashari, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Asha Thrazi, traveller.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "blessing")) {
      this.say("There are five different blessings available in five sacred places. These blessings are: the spiritual shielding, the spark of the phoenix, the embrace of tibia, the fire of the suns and the wisdom of solitude.");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "fire") || this.matches(input, "suns")) {
      this.say("Do you wish to receive the blessing of the two suns? It will cost you 10.000 gold, pilgrim.");
      return this.sunBlessingState;
    }
    if(this.matches(input, "job")) {
      this.say("I am a mystic of the suns. I provide protective blessings for those in need.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Edala, pilgrim.");
      continue;
    }
    if(this.matches(input, "mystic")) {
      this.say("We mystics are philosophers and healers.");
      continue;
    }
    if(this.matches(input, "cenath") || this.matches(input, "kuridai") || this.matches(input, "deraisim") || this.matches(input, "abdaisim") || this.matches(input, "teshial")) {
      this.say("I don't consider me a member of any caste, and I don't want to talk about this matter.");
      continue;
    }
    if(this.matches(input, "crunor")) {
      this.say("Crunor is great in his beauty.");
      continue;
    }
    if(this.matches(input, "priyla")) {
      this.say("The daughter of the stars is my patron.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("It is true that this weapon brings great power. But you should not look for power. It is wisdom you really need.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("News? I don't care about news.");
      continue;
    }
    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "sacred", "places")) {
      this.say("Just ask my about the blessing you are interested in.");
      continue;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      this.say(" You may receive the spiritual shielding in the whiteflowertemple south of Thais.");
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      this.say("The spark of the phoenix will be given to you by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "embrace")) {
      this.say("The druids north of Carlin will provide you with the embrace of tibia.");
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      this.say("Talk to the hermit Eremo on the isle of Cormaya about this blessing.");
      continue;
    }

  }

}

NPCScript.prototype.sunBlessingState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("All right. As you wish.");
    return this.baseState;
  }

  BLESSINGS.grant(this, player, {
    "blessing": PLAYER_STORAGE.BLESSING_FIRE_OF_THE_SUNS,
    "value": 3,
    "cost": 10000,
    "success": "Kneel down and receive the warmth of sunfire, pilgrim.",
    "poor": "Oh. You do not have enough money."
  });

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Sorry, please wait a moment ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
