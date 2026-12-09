import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { VOCATION } from "#player/vocation.js";

const BLOOD_HERB = 2798;
const BROOM = 2551;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Wyda's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  if(player.getVocation().isBaseVocation(VOCATION.DRUID)) {
    this.say(`Welcome to my hut, ${player.getName()}! It's always nice to see a druid here.`);
  } else if(player.getVocation().isBaseVocation(VOCATION.SORCERER)) {
    this.say(`What do you want, ${player.getName()}?`);
  } else {
    this.say(`Good day, ${player.getName()}.`);
  }
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good luck on your journeys.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "become", "witch")) {
      this.say(player.getSex().isFemale()
        ? "You can't just become a witch. Either you are or you aren't - and YOU obviously aren't!"
        : "You're a MAN!");
      continue;
    }
    if(this.matches(input, "blood", "herb")) {
      if(!gameServer.world.exchangeSystem.hasItems(player, BLOOD_HERB, 1)) {
        this.say("The blood herb is very rare. This plant would be very useful for me, but I don't know any accessible places to find it.");
        continue;
      }

      this.say("Do you have a blood herb for me?");
      return this.bloodHerbState;
    }
    if(this.matches(input, "job")) {
      this.say("I am a witch. Didn't you notice?");
      continue;
    }
    if(this.matches(input, "my", "name", "is")) {
      this.say("Nice to meet you.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Wyda, and what's yours?");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("I think it is the fourth year after Queen Eloise's crowning, but I cannot tell you date or time.");
      continue;
    }
    if(this.matches(input, "sorcerer")) {
      this.say("Sorcerers have forgotten about the root of all beings: nature.");
      continue;
    }
    if(this.matches(input, "druid")) {
      this.say("Druids are mostly fine people. I'm always happy when I meet one.");
      continue;
    }
    if(this.matches(input, "black", "knight")) {
      this.say("A black knight? Black is the color of witches, why whould any knight carry black?");
      continue;
    }
    if(this.matches(input, "knight")) {
      this.say("Knights succumb to the blindness of rage and the desire for violence and blood.");
      continue;
    }
    if(this.matches(input, "paladin")) {
      this.say("Paladins can use bows, but not brains.");
      continue;
    }
    if(this.matches(input, "queen")) {
      this.say("Eloise is Queen of Carlin. I don't care about royals much, as long as they don't try to tax me.");
      continue;
    }
    if(this.matches(input, "i", "live")) {
      this.say("That's nice.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("Carlin is a beautiful town, but far from here. Do you live there?");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("I've heard stories about that city. It's nowhere near here, that's all I can tell you about it.");
      continue;
    }
    if(this.matches(input, "stories")) {
      this.say("Thais is an overcrowded place inhabited by brutal murderers. At least that's what I've been told.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Tibia is the name of our continent.");
      continue;
    }
    if(this.matches(input, "tibianus") || this.matches(input, "ferumbras")) {
      this.say("Haha, that's a stupid name. Who's that?");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("There are too many royals on this continent if you ask me...");
      continue;
    }
    if(this.matches(input, "evil")) {
      this.say("Evilness doesn't scare me.");
      continue;
    }
    if(this.matches(input, "aureus")) {
      this.say("Aureus is a good friend who spends much time in this area!");
      continue;
    }
    if(this.matches(input, "bridge")) {
      this.say("There's a bridge to the west, but it's guarded by dwarfs.");
      continue;
    }
    if(this.matches(input, "plains") || this.matches(input, "havoc")) {
      this.say("Many tales exist about some so-called Plains of Havoc. It seems to be a dangerous place.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I can only help with knowledge. What do you want me to tell you about?");
      continue;
    }
    if(this.matches(input, "hunter")) {
      this.say("To the east, there is a little settlement of hunters. They are cruel humans who attack everything they see.");
      continue;
    }
    if(this.matches(input, "buy") || this.matches(input, "offer")) {
      this.say("I'm currently not selling anything.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("There's nothing I need right now, thanks.");
      continue;
    }
    if(this.matches(input, "key")) {
      this.say("I keep my keys where they belong - in my pocket.");
      continue;
    }
    if(this.matches(input, "monster") || this.matches(input, "creature")) {
      this.say("Many creatures live in, around, and beneath the swamp. Be careful!");
      continue;
    }
    if(this.matches(input, "swamp")) {
      this.say("Be careful of the swamp water, it's poisonous!");
      continue;
    }
    if(this.matches(input, "nature")) {
      this.say("There are many swamp plants, mushrooms, and herbs around here.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("There are many kinds of swamp plants, some can be used for potions, some not.");
      continue;
    }
    if(this.matches(input, "potion") || this.matches(input, "secret") || this.matches(input, "recipe")) {
      this.say("The recipe of the potions is one of the witches' secrets!");
      continue;
    }
    if(this.matches(input, "sister") || this.matches(input, "witches")) {
      this.say("Some sisters of mine are having a meeting nearby. Don't disturb them, or they will get angry and attack you.");
      continue;
    }
    if(this.matches(input, "mushroom")) {
      this.say("Mushrooms taste good and are useful for potions.");
      continue;
    }
    if(this.matches(input, "heal")) {
      this.say("I do not have any potions for healing available right now.");
      continue;
    }
    if(this.matches(input, "giant", "spider")) {
      this.say("Yes, there is such a thing in the east, on a small island. It's very powerful.");
      continue;
    }
    if(this.matches(input, "beholder")) {
      this.say("Beholders? Strange creatures that have mysterious magical abilities.");
      continue;
    }
    if(this.matches(input, "slime")) {
      this.say("There's lots of slime around. It is said that they live from the swamp water.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("I believe that nature itself is God.");
      continue;
    }
    if(this.matches(input, "magic") || this.matches(input, "spell")) {
      this.say("The magic of the witches is one of our secrets!");
      continue;
    }
    if(this.matches(input, "weatherwax") || this.matches(input, "ogg")) {
      this.say("I think I've heard that name before...");
      continue;
    }
    if(this.matches(input, "voodoo")) {
      this.say("I don't practice such nonsense, that's just a rumour.");
      continue;
    }
    if(this.matches(input, "coffin")) {
      this.say("That's none of your business.");
      continue;
    }
    if(this.matches(input, "dwarf") || this.matches(input, "dwarves") || this.matches(input, "little", "fellows")) {
      this.say("The little bearded fellows have a town somewhere in the northwest.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("Isn't that the name of the little bearded fellows' town?");
      continue;
    }
    if(this.matches(input, "gold") || this.matches(input, "platin")) {
      this.say("Money means nothing to me.");
      continue;
    }
    if(this.matches(input, "cookie")) {
      this.say("I bake cookies now and then in my spare time.");
      continue;
    }
    if(this.matches(input, "orange")) {
      this.say("I love exotic fruits. I have oranges imported from the south sometimes, but that's very expensive.");
      continue;
    }
    if(this.matches(input, "fly", "broom") || this.matches(input, "ride", "broom") || this.matches(input, "broom", "fly")) {
      this.say("Haha, no... where did you get that idea? I use it to sweep my platform.");
      continue;
    }
    if(this.matches(input, "broom")) {
      this.say("What about it?");
      continue;
    }
    if(this.matches(input, "platform")) {
      this.say("This platform and house were built by my mother, long ago.");
      continue;
    }
    if(this.matches(input, "mother")) {
      this.say("Of course my mother was also a witch!");
      continue;
    }
    if(this.matches(input, "crystal", "ball")) {
      this.say("It's a magical item that only witches can use.");
      continue;
    }
    if(this.matches(input, "earthquake")) {
      this.say("The earth in this region shakes now and then. Foolish people think that this is because the Gods are angry.");
      continue;
    }
    if(this.matches(input, "witch")) {
      this.say("Aye, I am a witch.");
      continue;
    }
    if(this.matches(input, "man") || this.matches(input, "men")) {
      this.say("There are only female witches.");
      continue;
    }
    if(this.matches(input, "power", "wand") || this.matches(input, "use", "wand") || this.matches(input, "what", "do", "wand")) {
      this.say("The power of the wand can only be used by witches.");
      continue;
    }
    if(this.matches(input, "wand") || this.matches(input, "spellwand")) {
      this.say("I use a wooden spellwand. Why are you asking?");
      continue;
    }
    if(this.matches(input, "quest")) {
      this.say("A quest? Well, if you're so keen on doing me a favour... Why don't you try to find a blood herb?");
      continue;
    }
    if(this.matches(input, "herbs")) {
      this.say("The swamp is home to a wide variety of herbs, but the most famous is the blood herb.");
      continue;
    }

  }

}

NPCScript.prototype.bloodHerbState = function*({ player }) {

  while(true) {
    if((yield) !== "yes") {
      continue;
    }

    if(!gameServer.world.exchangeSystem.takeItems(player, BLOOD_HERB, 1)) {
      this.say("Well, do you own one or not?");
      return this.baseState;
    }

    gameServer.world.exchangeSystem.giveItems(player, BROOM, 1);
    this.say("Thank you so much! Here, let me give you a reward...");
    return this.baseState;
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}, just a moment, please.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Farewell.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Farewell.");
}

export { NPCScript };
