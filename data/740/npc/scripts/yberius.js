import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Yberius's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, young ${player.getName()}! If you are new in Tibia, ask me for help.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`May the gods bless you, ${player.getName()}!`);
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
    if(this.matches(input, "name")) {
      this.say("I am Brother Yberius.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I have no job. I just live for the gods of Tibia.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("Earn some gold and upgrade your equipment.");
      continue;
    }
    if(this.matches(input, "gold")) {
      this.say("If you need money, you have to slay monsters and take their gold. Look for swamptrolls in the swamps. But be careful. They use poisoned weapons.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("It's the world of Tibia.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("They are the creators of Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "monsters")) {
      this.say("Even they have their part in the bigger scheme. Even if it eludes us mere mortals.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They are the creators of Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("There are the plants, the citizens, and the monsters.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Crunor, the god of plants and fertility, watches over all plants, small and big.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Just walk around and meet them. Chat and learn about them.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Even they have their part in the bigger scheme. Even if it eludes us mere mortals.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("The king resides in the far away city of Thais.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("The royal army is here to protect us.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The gods only know what this spawn of darkness might be up to.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("This blasphemous weapon has to be destroyed.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I won't take part in idle gossip.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("Earn some gold and upgrade your equipment.");
      continue;
    }
    if(this.matches(input, "money")) {
      this.say("If you need money, you have to slay monsters and take their gold. Look for swamptrolls in the swamps. But be careful. They use poisoned weapons.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("First you should buy a machete. You will need it in the swamps. And better don't explore without a shovel and a rope.");
      continue;
    }
    if(this.matches(input, "eat") || this.matches(input, "food")) {
      this.say("If you want to heal your wounds, buy somthething to eat or hunt some small game. If you are very weak just ask me to heal you.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}. Ask Shiantis for a watch, if you need one.`);
      continue;
    }

  }

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I can heal you for free.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I can heal you for free.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a moment, ${player.getName()}.`);
}

export { NPCScript };
