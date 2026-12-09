import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Quentin's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome, adventurer ${player.getName()}! If you are new in Tibia, ask me for help.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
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
    if(this.matches(input, "help")) {
      this.say("First you should try to get some gold to buy better equipment.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("If you need money you should slay monsters and take their gold. Look for spiders and rats.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("First you should buy a bag or backpack. That way your hands will be free to hold a weapon and a shield.");
      continue;
    }
    if(this.matches(input, "spiders")) {
      this.say("There are spiders' nests beyond our city near Gorn's shop and at the McRonalds' farm in the east.");
      continue;
    }
    if(this.matches(input, "rats")) {
      this.say("There are sewers underneath the city. They say these sewers are brimming with rats.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Quentin.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Job? I have no job. I just live for the gods of Tibia.");
      continue;
    }
    if(this.matches(input, "gods")) {
      this.say("They created Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That is where we are. The world of Tibia. Admire it's beauty.");
      continue;
    }
    if(this.matches(input, "monsters")) {
      this.say("There are really too many of them in Tibia. But who am I to challenge the wisdom of the gods?");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("On Tibia there are many forms of life. There are plants and people and monsters.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Just walk around, you will see grass, trees, and bushes.");
      continue;
    }
    if(this.matches(input, "people")) {
      this.say("I am a simple monk. I just know Sam, Frodo, and Gorn. They all live in the main street to the north.");
      continue;
    }
    if(this.matches(input, "sam")) {
      this.say("He is our blacksmith. He sells weapons and armour.");
      continue;
    }
    if(this.matches(input, "frodo")) {
      this.say("He is the owner of Frodo's Hut, the tavern north of this temple.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He is selling equipment. If you still have no backpack you should go and ask him for one.");
      continue;
    }
    if(this.matches(input, "elane")) {
      this.say("She is the leader of the local Paladins' guild.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("Muriel is a famous sorcerer. She is the keeper of arcane secrets that are known only to few mortals.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("The leader of the Knights' guild is a man of few words.");
      continue;
    }
    if(this.matches(input, "marvik")) {
      this.say("I admire the healing skills of Marvik.");
      continue;
    }
    if(this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Our king resides in the castle to the west.");
      continue;
    }
    if(this.matches(input, "lynda")) {
      this.say("She is a highly competent priest.");
      continue;
    }
    if(this.matches(input, "harkath")) {
      this.say("A hard man but his heart is in the right right place.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("I don't know much about the Tibian army. Ask general Harkath Bloodblade about that.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Hush! Do not mention the Evil One in these walls.");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("Harkath Bloodblade is his name.");
      continue;
    }
    if(this.matches(input, "bozo")) {
      this.say("He is the king's jester, but he believes himself to be the king of fools.");
      continue;
    }
    if(this.matches(input, "baxter")) {
      this.say("He is the guard of the royal castle.");
      continue;
    }
    if(this.matches(input, "oswald")) {
      this.say("This man is spreading horrible rumours all the time.");
      continue;
    }
    if(this.matches(input, "sherry") || this.matches(input, "mcronald") || this.matches(input, "donald")) {
      this.say("The McRonalds run the local farm.");
      continue;
    }
    if(this.matches(input, "lugri")) {
      this.say("Please do not mention the fallen one.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Legends tell us that that Excalibug is a gift of the gods. Banor used in his battles.  They say it was passed on to one of his followers.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, I know nothing new. Please ask Frodo about that topic.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There are really too many of them in Tibia. But who am I to challenge the wisdom of the gods?");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("First you should try to get some gold to buy better equipment.");
      continue;
    }
    if(this.matches(input, "spider")) {
      this.say("There are spiders' nests beyond our city near Gorn's shop and at the McRonalds' farm in the east.");
      continue;
    }
    if(this.matches(input, "rat")) {
      this.say("There are sewers underneath the city. They say these sewers are brimming with rats.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("You can enter the sewers thorugh a sewer grate. But watch out. There are many rats. And don't forget to bring a torch.");
      continue;
    }
    if(this.matches(input, "fight") || this.matches(input, "slay")) {
      this.say("Take a weapon into your hand and select a target. If you are wounded you should eat some food to heal your wounds.");
      continue;
    }
    if(this.matches(input, "eat") || this.matches(input, "food")) {
      this.say("If you would like to heal your wounds you should eat some food. Frodo sells excellent meals. But if you are very weak you can also come to me. I will heal you.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}. Ask Gorn for a watch, if you need one.`);
      continue;
    }

  }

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
