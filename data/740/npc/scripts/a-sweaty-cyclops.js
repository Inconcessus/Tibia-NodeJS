import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes A Sweaty Cyclops's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hum Humm! Welcume lil' ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye lil' one.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "fire", "sword")) {
      this.say("Do lil' one want to trade a fire sword?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "bright", "word")) {
      this.say("Do lil' one want to trade a bright sword?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "warlord", "sword")) {
      this.say("Do lil' one want to trade a warlord sword?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "sword", "of", "valor")) {
      this.say("Do lil' one want to trade a sword of valor?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "serpent", "sword")) {
      this.say("Do lil' one want to trade a serpent sword?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "enchanted", "plate")) {
      this.say("Do lil' one want to trade an enchanted plate armor?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "dragon", "shield")) {
      this.say("Do lil' one want to trade a dragon shield?");
      return this.tradeOfferState;
    }
    if(this.matches(input, "job")) {
      this.say("I am smith.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I called Bencthyclthrtrprr by me people. Lil' ones me call Big Ben.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("One day I'll go and look.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("Me parents live here before town was. Me not care about lil' ones.");
      continue;
    }
    if(this.matches(input, "big", "old")) {
      this.say("Mountain in south. Lil' lil' ones living there.");
      continue;
    }
    if(this.matches(input, "elves")) {
      this.say("Me not fight them, they not fight me.");
      continue;
    }
    if(this.matches(input, "humans")) {
      this.say("Always asking me for stuff they can't afford.");
      continue;
    }
    if(this.matches(input, "orcs")) {
      this.say("Silly ones. Not talk much. Always screaming and hitting.");
      continue;
    }
    if(this.matches(input, "minotaurs")) {
      this.say("They were friend with me parents. Long before elves here, they often made visit. No longer come here.");
      continue;
    }
    if(this.matches(input, "dwarfs") || this.matches(input, "lil", "lil")) {
      this.say("Lil' lil' ones are so fun. We often chat.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("You shut up. Me not want to hear.");
      continue;
    }
    if(this.matches(input, "smith")) {
      this.say("Working steel is my profession.");
      continue;
    }
    if(this.matches(input, "steel")) {
      this.say("Manny kinds of. Like Mesh Kaha Rogh, Za'Kalortith, Uth'Byth, Uth'Morc, Uth'Amon, Uth'Maer, Uth'Doon, and Zatragil");
      continue;
    }
    if(this.matches(input, "mesh", "kaha", "rogh")) {
      this.say("Steel that is singing when forged. No one knows where find today.");
      continue;
    }
    if(this.matches(input, "za", "kalortith")) {
      this.say("It's evil. Demon iron is. No good cyclops goes where you can find and need evil flame to melt.");
      continue;
    }
    if(this.matches(input, "uth", "byth")) {
      this.say("Not good to make stuff off. Bad steel it is. But eating magic, so useful is.");
      continue;
    }
    if(this.matches(input, "uth", "morc")) {
      this.say("Lil' ones it thieves' steel call sometimes. It's dark and making not much noise.");
      continue;
    }
    if(this.matches(input, "uth", "amon")) {
      this.say("Brigthsteel is. Much art made with it. Sorcerers to lazy and afraid to enchant much.");
      continue;
    }
    if(this.matches(input, "uth", "maer")) {
      this.say("Heartiron from heart of big old mountain, found very deep. Lil' lil ones fiercely defend. Not wanting to have it used for stuff but holy stuff.");
      continue;
    }
    if(this.matches(input, "uth", "doon")) {
      this.say("It's high steel called. Only lil' lil' ones know how make.");
      continue;
    }
    if(this.matches(input, "zatragil")) {
      this.say("Most ancients use dream silver for different stuff. Now ancients most gone. Most not know about.");
      continue;
    }
    if(this.matches(input, "teshial") || this.matches(input, "deraisim") || this.matches(input, "cenath") || this.matches(input, "kuridai")) {
      this.say("Is one of elven family or such thing. Me not understand lil' ones and their busisness.");
      continue;
    }
    if(this.matches(input, "cyclops")) {
      this.say("Me people not live here much. Most are far away.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Me wish I could make weapon like it.");
      continue;
    }

  }

}

NPCScript.prototype.tradeOfferState = function*() {

  if(this.isConfirmation(yield)) {
    this.say("You not have stuff me want for.");
  } else {
    this.say("Silly lil' one you are.");
  }

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()} waits. Me talks.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Hum Humm.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Hum Humm.");
}

export { NPCScript };
