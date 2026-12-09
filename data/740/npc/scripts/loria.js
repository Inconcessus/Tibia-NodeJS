import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

// The words of every spell Loria knows the formula to
const FORMULAS = new Map([
  [ "find person", "Say the words: exiva 'name'" ],
  [ "light", "Say the words: utevo lux" ],
  [ "light healing", "Say the word: exura" ],
  [ "light magic missile", "Say the word: adori" ],
  [ "antidote", "Say the words: exana pox" ],
  [ "intense healing", "Say the words: exura gran" ],
  [ "poison field", "Say the words: adevo grav pox" ],
  [ "great light", "Say the words: utevo gran lux" ],
  [ "fire field", "Say the words: adevo grav flam" ],
  [ "heavy magic missile", "Say the words: adori gran" ],
  [ "magic shield", "Say the words: utamo vita" ],
  [ "fireball", "Say the words: adori flam" ],
  [ "energy field", "Say the words: adevo grav vis" ],
  [ "destroy field", "Say the words: adito grav" ],
  [ "fire wave", "Say the words: exevo flam hur" ],
  [ "ultimate healing", "Say the words: exura vita" ],
  [ "great fireball", "Say the words: adori gran flam" ],
  [ "fire bomb", "Say the words: adevo mas flam" ],
  [ "firebomb", "Say the words: adevo mas flam" ],
  [ "energy beam", "Say the words: exevo vis lux" ],
  [ "creature illusion", "Say the words: utevo res ina 'creature'" ],
  [ "poison wall", "Say the words: adevo mas grav pox" ],
  [ "explosion", "Say the words: adevo mas hur" ],
  [ "fire wall", "Say the words: adevo mas grav flam" ],
  [ "great energy beam", "Say the words: exevo gran vis lux" ],
  [ "invisible", "Say the words: utana vid" ],
  [ "summon creature", "Say the words: utevo res 'creature'" ],
  [ "energy wall", "Say the words: adevo mas grav vis" ],
  [ "energy wave", "Say the words: exevo mort hur" ],
  [ "sudden death", "Say the words: adori vita vis" ]
]);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Loria, the apprentice of Alatar who studies magic by Lake Alatar
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a minute, ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`May the magic be with you, ${player.getName()}.`);
}

NPCScript.prototype.onAbandon = function(player) {
  this.say("Hope to see you again.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onAbandon;

NPCScript.prototype.baseState = function*(context) {

  /*
   * NPCScript.baseState
   * Answers on magic, and opens the two conversations that need a follow-up
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "light", "magic", "missile")) {
      this.say("You can activate this spell by pointing your index finger in the direction of your enemy, conjure the power of your rune and shoot the magic missiles in your enemy's body.");
      continue;
    }
    if(this.matches(input, "heavy", "magic", "missile")) {
      this.say("Remember the spell where you only got to wave your hand? Well, wave it twice and shoot a heavy magic missile at your enemy. This spell will create a rune with five charges.");
      continue;
    }
    if(this.matches(input, "magic", "shield")) {
      this.say("Well, mages are more bookworms than sportsmen, and as such often neglect their physical fitness. In ancient tomes lies the power to use mana as an equivalent to life. So use this spell to survive.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "spell")) {
      // She thinks a knight would not follow her anyway
      if(context.player.getVocation().getBaseVocation() === VOCATION.KNIGHT) {
        this.say("I could tell you much about all sorcerer spells, but you won't understand it. Anyway, feel free to ask me.");
        continue;
      }

      this.say("Oh, I can tell you a lot about all sorcerer spells. Feel free to ask me.");
      continue;
    }
    if(this.matches(input, "formula")) {
      this.say("Which is the spell, you need the formula to?");
      return this.formulaState;
    }
    if(this.matches(input, "reward")) {
      this.say("I'll teach you a very seldom spell.");
      return this.rewardState;
    }
    if(this.matches(input, "job")) {
      this.say("I am studying the power of magic all the time.");
      continue;
    }
    if(this.matches(input, "lake")) {
      this.say("I hope you like it. It is named like my master, Alatar, the Sage");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Loria, a former apprentice of Alatar, the Sage.");
      continue;
    }
    if(this.matches(input, "praise", "alatar")) {
      this.say("I praise my master Alatar.");
      continue;
    }
    if(this.matches(input, "alatar")) {
      this.say("Well, he was my great master. He taught me all these fantastic things about magic. I really miss him.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time means nothing to me.");
      continue;
    }
    if(this.matches(input, "buy")) {
      this.say("I don't care for money, I care for magic.");
      continue;
    }
    if(this.matches(input, "power")) {
      this.say("Although your attack spells get stronger with your usage of magic, real power is gained by finding strategies to properly use your magic abilities.");
      continue;
    }
    if(this.matches(input, "mana")) {
      this.say("Mana is the source of all magic. If you use spells, it will drain mana from your energy pool. This mana regenerates slowly, if you eat, or if you drink those mana fluids you can buy at Xodet's.");
      continue;
    }
    if(this.matches(input, "gorn")) {
      this.say("He runs an equipment shop close to the north gate of the city.");
      continue;
    }
    if(this.matches(input, "xodet")) {
      this.say("He runs a magic shop in the main road.");
      continue;
    }
    if(this.matches(input, "kill")) {
      this.say("Killing and destruction are just foolish steaps to entrophy.");
      continue;
    }
    if(this.matches(input, "quest")) {
      this.say("I heard from a mystic bone of the lich lord below the House of Necromant. Bring it to me, and you will receive a reward.");
      continue;
    }
    if(this.matches(input, "crystal")) {
      this.say("The mystic crystal should be able to resurrect fresh corpses.");
      continue;
    }
    if(this.matches(input, "necromant")) {
      this.say("He lived in a lonely house in the south eastern part of Tibia beyond the mountains.");
      continue;
    }
    if(this.matches(input, "rune")) {
      this.say("All spells starting with the syllable 'ad' must be burned into a rune. For this buy a rune from Xodet and put it in one of your hands. Now cast the formula of the spell.");
      continue;
    }
    if(this.matches(input, "muriel")) {
      this.say("He runs his magic shop in the southwest of the city. He sells runes and spells and helps you, if you want to become a sorcerer.");
      continue;
    }
    if(this.matches(input, "find", "person")) {
      this.say("If you search someone, this spell will give you an idea of the direction you must head. You will be able to see, whether he is below or above you.");
      continue;
    }
    if(this.matches(input, "light", "healing")) {
      this.say("The paths to the next temple are long. Even in Tibia. So learn this spell, and be able to heal yourself during your travels. This spell will only cure small wounds, but it is pretty helpful.");
      continue;
    }
    if(this.matches(input, "great", "light")) {
      this.say("This spell will illuminate your whole screen and last longer than 'light'. Use it in deep dungeons, 'cause behind every corner there could be your last enemy ... and you might just walk into him.");
      continue;
    }
    if(this.matches(input, "light")) {
      this.say("A ray of light will emerge from your flat hand to illuminate your environment.");
      continue;
    }
    if(this.matches(input, "antidote")) {
      this.say("This spell sucks the venom out of your veins, that some enemy might have injected.");
      continue;
    }
    if(this.matches(input, "intense", "healing")) {
      this.say("This spell will cure more wounds or greater ones at once. This is of course more 'mana intensive', but everybody will sooner or later get in a situation where mana is nothing - compared to life.");
      continue;
    }
    if(this.matches(input, "poison", "field")) {
      this.say("This spell will create a single field of poisonous gas. Cast it on a creature you were not able to arrange a peace treaty with. If it has no antidote, watch what could happen if you forget yours.");
      continue;
    }
    if(this.matches(input, "fire", "field")) {
      this.say("This spell acts similar to the 'poison field' spell, except that you create fire instead of poisonous gas. Don't enter it yourself or you will realize why it is said that 'fire eats everything'.");
      continue;
    }
    if(this.matches(input, "great", "fireball")) {
      this.say("Imagine scaling the normal fireball by two and raising the fire temperature.");
      continue;
    }
    if(this.matches(input, "fireball")) {
      this.say("A perfect symbiosis of fire and wind. More is not to be said about this spell. Use this fireball as a warning or as your defence, but don't burn your fingers.");
      continue;
    }
    if(this.matches(input, "energy", "field")) {
      this.say("This one will create a field of energy. Everyone stepping in will be struck from lightning. This field will not last as long as poison or fire fields, but it is more deadly.");
      continue;
    }
    if(this.matches(input, "destroy", "field")) {
      this.say("Trapped again between fire, poison and energy fields? This spell will give you the ability to destruct the fields, so you can pass safely.");
      continue;
    }
    if(this.matches(input, "fire", "wave")) {
      this.say("Turn to you opponent and release the forces of nature with a whisper of your voice. A triangle of fire will burn all persons in your view, so take care, in which direction you look!");
      continue;
    }
    if(this.matches(input, "ultimate", "healing")) {
      this.say("This spell is able to cure almost every injury at a higher cost than the other healing spells.");
      continue;
    }
    if(this.matches(input, "firebomb") || this.matches(input, "fire", "bomb")) {
      this.say("With a snip of your finger you can cover the floor with a burning carpet that keeps on burning for a while.");
      continue;
    }
    if(this.matches(input, "energybeam")) {
      this.say("A ray of energy will strike everyone in your current direction");
      continue;
    }
    if(this.matches(input, "creature", "illusion")) {
      this.say("A good one to scare childs. You can change your appearance to any monster. You can be as handsome as a ghoul!");
      continue;
    }
    if(this.matches(input, "poison", "wall")) {
      this.say("With this one you can create a huge wall of poisonous gas. Many monsters will be too scared to pass the wall and if they do, they will choke from nausea.");
      continue;
    }
    if(this.matches(input, "explosion")) {
      this.say("A strong blast of fire wounds the opponent you point at, and the adjacent squares.");
      continue;
    }
    if(this.matches(input, "fire", "wall")) {
      this.say("As the poison wall, this spell creates an even larger wall of fire, burning everyone who passes.");
      continue;
    }
    if(this.matches(input, "great", "energy", "beam")) {
      this.say("A lightning bolt strikes the point you look at.");
      continue;
    }
    if(this.matches(input, "invisible")) {
      this.say("This spell drains the colors out of you body, making yourself invisible for an hour or two.");
      continue;
    }
    if(this.matches(input, "summon", "creature")) {
      this.say("This one gives you the ability to summon monsters that aid you in your battles.");
      continue;
    }
    if(this.matches(input, "energy", "wall")) {
      this.say("Attracts lightning bolts from the sky, to form a giant wall, seriously damaging everyone who passes.");
      continue;
    }
    if(this.matches(input, "energy", "wave")) {
      this.say("Shoots a triangular bundle of lightning bolts in the direction you look.");
      continue;
    }
    if(this.matches(input, "sudden", "death")) {
      this.say("The best spell for deciding a battle within seconds. The spell tries to interrupt the opponents heart beat, leading to his instant death in most cases.");
      continue;
    }

  }

}

NPCScript.prototype.formulaState = function*(context) {

  /*
   * NPCScript.formulaState
   * Names the words of whichever spell is asked for
   */

  while(true) {

    let formula = FORMULAS.get(yield);

    if(formula === undefined) {
      continue;
    }

    this.say(formula);

    return this.baseState;

  }

}

NPCScript.prototype.rewardState = function*(context) {

  /*
   * NPCScript.rewardState
   * Names the reward she offers for the mystic bone of the lich lord
   */

  while(true) {

    if((yield) !== "spell") {
      continue;
    }

    this.say("I'll teach you 'exevo gran mas vis', but bring me this bone first!");

    return this.baseState;

  }

}

export { NPCScript };
