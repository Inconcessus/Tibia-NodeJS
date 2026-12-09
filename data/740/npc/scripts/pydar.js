import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { BLESSINGS } from "#data/player-storage/blessings.js";

const PHOENIX_EGG = 2328;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Pydar's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healBurn = function(player) {
  return "You are burning. Take it as a blessing and don't cry like a baby, jawoll.";
}

NPCScript.prototype.healWounds = function(player) {
  return "Weakling! If you are not prepared to face the heat, stay out of the fire! Oh all right, I will heal you a little.";
}

NPCScript.prototype.onFocus = function(player) {
  if(BLESSINGS.isFavouredByPhoenix(player)) {
    this.say(`Be greeted ${player.getName()}! I can smell the scent of a phoenix on you!`);
  } else {
    this.say(`Welcome, pilgrim ${player.getName()}! May the flame guide you!`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`May the fire in your heart never die, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*(context) {

  let { player } = context;

  while(true) {
    let input = yield;

    if(this.matches(input, "help")) {
      this.say("I an not here to help; you have to help yourself.");
      continue;
    }
    if(this.matches(input, "scent") || this.matches(input, "phoenix", "egg")) {
      if(BLESSINGS.isFavouredByPhoenix(player)) {
        this.say("The phoenix seems to be fond of you! If you had a real phoenix egg on you, I could provide you the blessing of the spark of the phoenix more easy and cheaper!");
      }
      continue;
    }
    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "spark") || this.matches(input, "phoenix")) {
 {
      let favoured = BLESSINGS.isFavouredByPhoenix(player);
      let hasEgg = gameServer.world.exchangeSystem.hasItems(player, PHOENIX_EGG, 1);

      if(favoured && hasEgg) {
        this.say("Since the phoenix smiles upon you, you might receive this blessing for 9.000 gold while you have a phoenix egg with you. So are you ready?");
        context.blessingCost = 9000;
        context.blessingSuccess = "So receive the mark of the flame and be blessed by the phoenix, pilgrim";
      } else if(favoured) {
        this.say("Since the phoenix smiles upon you, could have received this blessing cheaper if you had a phoenix egg with you. But because you don't have it with you, its still 10.000 gold. Is that ok?");
        context.blessingCost = 10000;
        context.blessingSuccess = "So receive the mark of the flame and be blessed by the phoenix, pilgrim";
      } else {
        this.say("The spark of the phoenix is given by me and by the great geomancer of the local earthtemple. Do you wish to receive my part of blessing of the phoenix for 10.000 gold?");
        context.blessingCost = 10000;
        context.blessingSuccess = "So receive the mark of the flame and be blessed by the phoenix, pilgrim.";
      }

      return this.fireBlessingState;
    }
    }
    if(this.matches(input, "suns")) {
      this.say("You can ask for the blessing of the two suns in the suntower near Ab'Dendriel.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the head pyromancer of Kazordoon.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Pydar Firefist, Son of Fire, from the Savage Axes.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That is our world.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("Our city was founded in ancient times. Abandoned by the gods we once fought for, we created a secure haven for our people.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("This mountain is said to be the oldest in the world. It is the place where fire and earth meet and separate at the same time.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Stupid race. They have no understanding of the ways of the world.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("They took the place dwarves once held in the world. They don't see that they are destined to fall just like we did.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("The arch enemy. We could have destroyed them long ago, but this would have meant doing a favour to the gods which betrayed us.");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("Another pawn the gods do not care for any longer. A discarded toy like all of the elder races.");
      continue;
    }
    if(this.matches(input, "pyromancer")) {
      this.say("We are the keepers and shepherds of the elemental force of fire.");
      continue;
    }
    if(this.matches(input, "god") || this.matches(input, "keeper") || this.matches(input, "shepherd")) {
      this.say("The ways of the gods are imprehensible to mortals. On the other hand, the elements are raw forces and can be understood and tamed.");
      continue;
    }
    if(this.matches(input, "fire", "devil")) {
      this.say("They mock the great flame by their existence. BLAST THEM ALL! Jawoll!");
      continue;
    }
    if(this.matches(input, "fire") || this.matches(input, "flame")) {
      this.say("Unlike the gods, the elements don't use mortals as toys, A skilled mind can understand and even control them to some extent.");
      continue;
    }
    if(this.matches(input, "durin")) {
      this.say("Though we are through with the so-called gods, Durin, the first dwarf to aquire divine powers of his own, is considered a protector of our race.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("Life feeds on fire and ultimately fire will feed on life.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("I don't care much about plants.");
      continue;
    }
    if(this.matches(input, "citizen")) {
      this.say("Many brave people are citizens of our town.");
      continue;
    }
    if(this.matches(input, "kroox")) {
      this.say("He is a smith. If you are looking for exquisite weapons and armour just talk to him.");
      continue;
    }
    if(this.matches(input, "jimbin")) {
      this.say("He and his wife are running the Jolly Axeman tavern.");
      continue;
    }
    if(this.matches(input, "maryza")) {
      this.say("She and her husband are running the Jolly Axeman tavern.");
      continue;
    }
    if(this.matches(input, "bezil") || this.matches(input, "nezil")) {
      this.say("Bezil and Nezil are buying and selling equipment of all kinds.");
      continue;
    }
    if(this.matches(input, "uzgod")) {
      this.say("Uzgod is a weaponsmith just like those in the old legends.");
      continue;
    }
    if(this.matches(input, "etzel")) {
      this.say("Etzel is a true master of the elements. He is a role-model for our youngsters, jawoll.");
      continue;
    }
    if(this.matches(input, "gregor")) {
      this.say("The leader of the Thaian Knights' guild is a man of few words.");
      continue;
    }
    if(this.matches(input, "duria")) {
      this.say("She is the first knight of Kazordoon. She is responsible for teaching our young warriors how to handle an axe.");
      continue;
    }
    if(this.matches(input, "emperor") || this.matches(input, "kruzak")) {
      this.say("Our emperor has his halls in the upper caves.");
      continue;
    }
    if(this.matches(input, "geomancer")) {
      this.say("They are followers of the path of earth.");
      continue;
    }
    if(this.matches(input, "technomancer")) {
      this.say("Those heretics believe they have discovered a new elemental force they can control easily. These fools, they'll bring doom on us all!");
      continue;
    }
    if(this.matches(input, "motos") || this.matches(input, "general")) {
      this.say("He is the fiercest axefighter of our times and a fine strategist.");
      continue;
    }
    if(this.matches(input, "army")) {
      this.say("Our armies can defend Kazordoon against any threat by means of its strong  fortifications.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("If he ever dares enter Kazordoon I will gladly dump him into the lava. Tthe sacred flame shall bring justice upon him.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A weapon too powerful to be wielded by mortals. It has to be returned to the fire which gave birth to it.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("I am a busy man. I have no time for idle chitchat.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("May the great flame devour them all!");
      continue;
    }
    if(this.matches(input, "quest") || this.matches(input, "task") || this.matches(input, "what", "do")) {
      this.say("Ask around. There's a lot to do, jawoll.");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "money")) {
      this.say("Gold has been given birth to by the great flame. So it is wise to give some back to the fire now and then.");
      continue;
    }
    if(this.matches(input, "equipment")) {
      this.say("Bezil and Nezil are runing a shop where you can buy all the stuff you need.");
      continue;
    }
    if(this.matches(input, "fight")) {
      this.say("You should fight like fire, fearless and without mercy.");
      continue;
    }
    if(this.matches(input, "pilgrimage") || this.matches(input, "ashes")) {
      this.say("Whenever you receive a lethal wound your lifeforce is damaged. With every single of the five blessings you have this damage will be reduced.");
      continue;
    }
    if(this.matches(input, "blessing")) {
      this.say("There are five different blessings available in five sacred places. These blessings  are: the spiritual shielding, the spark of the phoenix, the embrace of tibia, the fire of the suns and the wisdom of solitude.");
      continue;
    }
    if(this.matches(input, "sacred", "places")) {
      this.say("Just ask in which of the five blessings you are interested in.");
      continue;
    }
    if(this.matches(input, "spiritual") || this.matches(input, "shielding")) {
      this.say(" You can receive the spiritual shielding in the whiteflowertemple south of thais.");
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
      this.say("It's the fourth age of the yellow flame.");
      continue;
    }

  }

}

NPCScript.prototype.fireBlessingState = function*({ player, blessingCost, blessingSuccess }) {

  if(!this.isConfirmation(yield)) {
    this.say("Perhaps another time.");
    return this.baseState;
  }

  if(BLESSINGS.hasSparkOfThePhoenix(player)) {
    this.say("You already possess this blessing.");
    return this.baseState;
  }

  if(!BLESSINGS.hasSparkEarthPart(player)) {
    this.say("You need the blessing of the great geomancer first.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, blessingCost)) {
    this.say("Oh. You do not have enough money.");
    return this.baseState;
  }

  BLESSINGS.completeSparkOfThePhoenix(player);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.say(blessingSuccess);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("May the fire in your heart never die.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("May the fire in your heart never die.");
}

export { NPCScript };
