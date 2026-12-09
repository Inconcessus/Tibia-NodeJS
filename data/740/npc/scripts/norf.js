import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Norf's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function() {
  this.say("Welcome, Pilgrim.");
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I am here to provide one of the five blessings.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Norf.");
      continue;
    }
    if(this.matches(input, "pilgrimage")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "ashes")) {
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
    if(this.matches(input, "spark")) {
      this.say("The spark of the phoenix is given by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "phoenix")) {
      this.say("The spark of the phoenix is given by the dwarven priests of earth and fire in Kazordoon.");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      this.say("Here in the whiteflower temple you may receive the blessing of spiritual shielding. But we must ask of you to sacrifice 10.000 gold. Are you still interested?");
      return this.shieldingBlessingState;
    }
    if(this.matches(input, "embrace")) {
      this.say("The druids north of Carlin will provide you with the embrace of tibia.");
      continue;
    }
    if(this.matches(input, "fire") || this.matches(input, "suns")) {
      this.say("You can ask for the blessing of the two suns in the suntower near Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "solitude")) {
      this.say("Talk to the hermit Eremo on the isle of Cormaya about this blessing.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}. Ask Gorn for a watch, if you need one.`);
      continue;
    }

  }

}

NPCScript.prototype.shieldingBlessingState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Ok. Suits me.");
    return this.baseState;
  }

  BLESSINGS.grant(this, player, {
    "blessing": PLAYER_STORAGE.BLESSING_SPIRITUAL_SHIELDING,
    "cost": 10000,
    "success": "So receive the shielding of your spirit, pilgrim.",
    "poor": "Oh. You do not have enough money."
  });

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I will heal you.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I will heal you.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}

export { NPCScript };
