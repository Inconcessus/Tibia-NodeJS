import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kawill's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healBurn = function(player) {
  return "You are burning. Let me help you.";
}

NPCScript.prototype.healPoison = function(player) {
  return "You are poisoned. Let me help you.";
}

NPCScript.prototype.healWounds = function(player) {
  return "You are hurt, my child. Let me heal your wounds.";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! May earth protect you!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Earth under your feet, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
      this.say("The spark of the phoenix is given by me and by the great pyromancer in the nearby firetemple. Do you wish to receive my part of the blessing of the phoenix?");
      return this.earthBlessingState;
    }
    if(this.matches(input, "fire", "suns")) {
      this.say("You can get the blessing of the two suns in the suntower near Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the great geomancer of dwarvenkind.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Kawill Marbleeye, Son of Earth, from the Molten Rock.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Nice world in general. It's a shame there is so much water ruining the general impression.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("By using the powers of fire and earth we forced the river that once wound its way through the big old one in other directions, and created our home.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("The mountain we live in is called the big old one. It's the mountain of mountains, and it isand like a friend and protector to our race.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Who cares for that silly people.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("We are allied with this young race, though they seldom have the wisdom to listen to us.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("Stupid beasts. Their savagery is only rivalled by their smell.");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("They lost their way long ago. Now they are lost and doomed. It should be a warning to all of us.");
      continue;
    }
    if(this.matches(input, "geomancer")) {
      this.say("We investigate the will of the earth. It is our duty to make sure things to work in their natural way.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("The gods are treacherous and vain. They want to use us like they did in the past. Only the elements can be trusted, because all they want is for nature to run its set course.");
      continue;
    }
    if(this.matches(input, "earth")) {
      this.say("The lifegiving earth protects us, feeds us and takes us home after death.");
      continue;
    }
    if(this.matches(input, "fire")) {
      this.say("Where earth is giving, fire is taking. That is the way of the elements.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life is born by earth and fed by earth.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Plants are minor messengers of earth. If you understand the soil you understand the plants.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Many people are living in the embracement of earth in Kazordoon.");
      continue;
    }
    if(this.matches(input, "kroox")) {
      this.say("He is a fine smith and his armour may save your neck one day.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("He is a jolly fellow and one of the oldest dwarves alive.");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("She is a fine cook, jawoll.");
      continue;
    }
    if(this.matches(input, "bezil") || this.matches(input, "nezil")) {
      this.say("Bezil and Nezil have pawn and equpiment shop with an amazing stock.");
      continue;
    }
    if(this.matches(input, "uzgod")) {
      this.say("Uzgod is a blacksmith and understands the ways of his element well.");
      continue;
    }
    if(this.matches(input, "etzel")) {
      this.say("I fear the sorcerers focus on the destructive forces of fire. They forget about the protection earth could provide.");
      continue;
    }
    if(this.matches(input, "motos")) {
      this.say("The scars in this dwarf's face tell the tale of many a great battle.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("The celestial paladin, the protector of our race. The only divine being we care for and the only one who still cares for dwarfs.");
      continue;
    }
    if(this.matches(input, "duria")) {
      this.say("The first knight of dwarvenkind is a fine woman.");
      continue;
    }
    if(this.matches(input, "emperor") || this.matches(input, "kruzak")) {
      this.say("The emperor has rarely visited the temple district in the last years. He should care more about spirituality then about politics. Jawoll.");
      continue;
    }
    if(this.matches(input, "pyromancer")) {
      this.say("They are the followers of the great flame.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("FOOLS! FOOLS! ALL OF THEM! MAY EARTH SWALLOW THEM ALL!");
      continue;
    }
    if(this.matches(input, "general")) {
      this.say("He finally made his peace with his own heart.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Our fortresses are strong and easy to defend. Any aggressor will be smashed by our armies. Most intruders will not get manage to pass the colossus.");
      continue;
    }
    if(this.matches(input, "colossus")) {
      this.say("The big fortress that guards our realm is shaped like a dwarf.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("The day will come when he finally bites the dust.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Ah, a weapon to be feared by man, beast and god alike, jawoll. He who wields it will be both blessed and cursed at the same time.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("There will be nothing new, but every pain and every pleasure will return to you, and all in the same order. The eternal hour glass of existence will be turned again and again, and you will be turned with it, little speck of dust.");
      continue;
    }
    if(this.matches(input, "nietzsche")) {
      this.say("In his mind he might have been a giant, but in his heart he was a dwarf.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("May the earth swallow them all!");
      continue;
    }
    if(this.matches(input, "stone", "golem")) {
      this.say("These beings are filled with the power of earth. Therefore they, too, are sacred in a way.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I am a mere diviner of earth's will and not allowed to help you.");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("There's nothing I need, better ask others.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("Gold is one of earth's treasures. To have gold is to be blessed by earth. To be rich is to be favoured by earth.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("You can buy equiment in Bezil's and Nezil's little shop.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("Never forget your defence when fighting.");
      continue;
    }
    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you recive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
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
      this.say("You can receive the spiritual shielding which in the whiteflower temple south of thais.");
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
    if(this.matches(input, "time")) {
      this.say("Time is not of importance.");
      continue;
    }

  }

}

NPCScript.prototype.earthBlessingState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Ok. If you don't want it ... .");
    return this.baseState;
  }

  if(BLESSINGS.hasSparkEarthPart(player) || BLESSINGS.hasSparkOfThePhoenix(player)) {
    this.say("You already possess my blessing.");
    return this.baseState;
  }

  BLESSINGS.grantSparkEarthPart(player);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.say("So receive the blessing of the live-giving earth, pilgrim.");

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Earth under your feet, pilgrim.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Earth under your feet, pilgrim.");
}
NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}

export { NPCScript };
