import CONST from "#const/constants.json" with { "type": "json" };
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Healer } from "#npc/npc-trait-healer.js";
import { FUGIO_DIARY, ISLE_OF_KINGS, ITEM } from "#data/player-storage/quests/isle-of-kings.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Costello's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: emergency healing
Object.assign(NPCScript.prototype, Healer.prototype);

NPCScript.prototype.healHealthy = function(player) {
  return "You aren't looking that bad. Sorry, I can't help you.";
}

NPCScript.prototype.onFocus = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    this.say("WHAT? You have to be that trespasser my brothers told me about! Entering the restricted area is a horrible crime!");
    return;
  }

  this.say(`Welcome, ${player.getName()}! Feel free to tell me what has brought you here.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.findBlackBook = function(container) {

  /*
   * NPCScript.findBlackBook
   * Searches a container and everything inside it for the black book that Fugio wrote, which is
   * the one book of its kind that still carries his hand
   */

  for(let thing of container.getItems()) {

    if(thing.getId() === ITEM.FUGIO_DIARY && thing.getContent() === FUGIO_DIARY) {
      return thing;
    }

    if(thing.getItems === undefined) {
      continue;
    }

    let nested = this.findBlackBook(thing);

    if(nested !== null) {
      return nested;
    }

  }

  return null;

}

NPCScript.prototype.takeBlackBook = function(player) {

  /*
   * NPCScript.takeBlackBook
   * Hands Fugio's black book over to Costello and returns whether it was carried at all
   */

  let backpack = player.equipment.peekIndex(CONST.EQUIPMENT.BACKPACK);

  if(backpack === null) {
    return false;
  }

  let book = this.findBlackBook(backpack);

  if(book === null) {
    return false;
  }

  return book.remove() !== null;

}

NPCScript.prototype.rewardDiary = function(player) {

  /*
   * NPCScript.rewardDiary
   * Takes the black book and blesses an ankh for whoever carried it out of the ghostlands
   */

  if(!this.takeBlackBook(player)) {
    return false;
  }

  if(!gameServer.world.exchangeSystem.giveItems(player, ITEM.BLESSED_ANKH, 1)) {
    return false;
  }

  ISLE_OF_KINGS.returnFugioDiary(player);

  return true;

}

NPCScript.prototype.baseState = function*({ player }) {

  /*
   * NPCScript.baseState
   * Tells the story of the monastery and of the brother who went below and never came back
   */

  while(true) {

    let input = yield;

    if(ISLE_OF_KINGS.isIntruder(player)) {
      if(this.matches(input, "crime") || this.matches(input, "absolution")) {
        return this.absolutionState;
      }

      if(this.matches(input, "heal")) {
        this.say("I won't waste my healing powers on you, spawn of evil!");
      } else {
        this.say("Be gone!");
      }

      return null;
    }

    if(this.matches(input, "heal")) {
      this.healPlayer(player);
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Costello.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the abbot of the white raven monastery on the isle of the kings.");
      continue;
    }
    if(this.matches(input, "tomb") || this.matches(input, "crypts")) {
      if(!ISLE_OF_KINGS.hasCatacombAccess(player)) {
        this.say("The tombs and crypts of the Thaian lineage are well protected deep beneath our abbey, although ... but surely this will not interest you.");
      }
      continue;
    }
    if(this.matches(input, "although") || this.matches(input, "interest")) {
      if(!ISLE_OF_KINGS.hasCatacombAccess(player)) {
        this.say("In my dreams the dead are talking to me about torment and disturbance. But I might be imagining things.");
      }
      continue;
    }
    if(this.matches(input, "imagining") || this.matches(input, "torment") || this.matches(input, "disturbance")) {
      if(!ISLE_OF_KINGS.hasCatacombAccess(player)) {
        this.say("Brother Fugio, the only one of our order who is allowed to enter the crypts, assures me everything is all right.");
      }
      continue;
    }
    if(this.matches(input, "fugio") || this.matches(input, "alright")) {
      if(!ISLE_OF_KINGS.hasCatacombAccess(player)) {
        this.say("To be honest, I fear the omen in my dreams may be true. Perhaps Fugio is unable to see the danger down there. Perhaps ... you are willing to investigate this matter?");
        return this.searchState;
      }
      continue;
    }
    if(this.matches(input, "diary")) {
      if(ISLE_OF_KINGS.hasReturnedFugioDiary(player)) {
        this.say("Thank you again for handing me that diary.");
        continue;
      }

      this.say("Do you want me to inspect a diary?");
      return this.diaryState;
    }
    if(this.matches(input, "passage")) {
      if(ISLE_OF_KINGS.canGrantPassage(player)) {
        this.say("Oh of course, I will order Jack and the fisher Windtrouser to give you transportation if needed.");
        ISLE_OF_KINGS.grantPassage(player);
      } else {
        this.say("You should not be here at all and I won't allow anyone to transport you from or to this isle.");
      }
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That is the name of our world and its major continent.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all life on it.");
      continue;
    }
    if(this.matches(input, "life")) {
      this.say("On Tibia there are many forms of life. Plants, the citizens, and monsters.");
      continue;
    }
    if(this.matches(input, "plant")) {
      this.say("Just walk around, you will see grass, trees, and bushes.");
      continue;
    }
    if(this.matches(input, "white", "raven")) {
      this.say("The legends tell us of a white raven which lead the ship of the first monk of our order here. He discovered this isle and the caves beneath it.");
      continue;
    }
    if(this.matches(input, "caves")) {
      this.say("Anselm, the first of our order, discovered them while looking for a suitable burial place for his king.");
      continue;
    }
    if(this.matches(input, "anselm")) {
      this.say("He was a humble and pious man, and he was chosen by the royal family of thais to find a resting place for their dead.");
      continue;
    }
    if(this.matches(input, "isle") || this.matches(input, "order")) {
      this.say("We founded our monastery to guard the royal tombs and to gather wisdom and knowledge.");
      continue;
    }
    if(this.matches(input, "wisdom") || this.matches(input, "knowledge")) {
      this.say("You are allowed to enter the library upstairs. Stay there and don't go upstairs, because that area is reserved for members of our order.");
      continue;
    }
    if(this.matches(input, "tibianus")) {
      this.say("One day every Tibianus ends up here.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("The bygone leaders of the Thaian empire rest beneath this monastery in tombs and crypts.");
      continue;
    }
    if(this.matches(input, "ferumbras")) {
      this.say("Don't mention this servant of evil here.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("Sadly we have only little knowledge on this topic.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, we rarely hear anything new here.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("There are really too many of them in Tibia. But who are we to question the wisdom of the gods?");
      continue;
    }

  }

}

NPCScript.prototype.absolutionState = function*({ player }) {

  let price = ISLE_OF_KINGS.getAbsolutionPrice(player);
  let formattedPrice = price.toLocaleString("en-US").replace(",", ".");

  this.say(`The only way to redeem such an offense is the sacrifice of ${formattedPrice} gold pieces! Are you willing to pay that sum?`);

  if(!this.isConfirmation(yield)) {
    this.say("Then be gone!");
    return null;
  }

  if(!gameServer.world.exchangeSystem.takeGold(player, price)) {
    this.say("Begone! You do not have enough money!");
    return null;
  }

  ISLE_OF_KINGS.absolve(player);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);
  this.say("So receive your absolution! And never do such a thing again!");

  return this.baseState;

}

NPCScript.prototype.searchState = function*({ player }) {

  /*
   * NPCScript.searchState
   * Opens the catacombs for whoever agrees to go looking for Fugio
   */

  while(true) {

    let input = yield;

    if(input === "no") {
      this.say("Please forgive an old man, I shouldn't have asked a stranger anyways.");
      return this.baseState;
    }

    if(input !== "yes") {
      continue;
    }

    this.say("Thank you very much! From now on you may open the warded doors to the catacombs");
    ISLE_OF_KINGS.openCatacombs(player);

    return this.baseState;

  }

}

NPCScript.prototype.diaryState = function*({ player }) {

  let input = yield;

  if(input !== "yes" || !this.rewardDiary(player)) {
    this.say("Uhm, as you wish.");
    return this.baseState;
  }

  this.say("By the gods! This is brother Fugio's handwriting and what I read is horrible indeed! You have done our order a great favour by giving this diary to me! Take this blessed Ankh. May it protect you in even your darkest hours.");

  return this.baseState;

}

NPCScript.prototype.onIdle = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I will heal you.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Remember: If you are heavily wounded or poisoned, I will heal you.");
}

NPCScript.prototype.onBusy = function(player) {

  if(ISLE_OF_KINGS.isIntruder(player)) {
    this.say("WHAT? You have to be that trespasser my brothers told me about! Entering the restricted area is a horrible crime!");
    return;
  }

  this.say(`Please wait a minute, ${player.getName()}.`);

}

export { NPCScript };
