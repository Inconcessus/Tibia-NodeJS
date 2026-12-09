import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Trader } from "#npc/npc-trait-trader.js";
import CONST from "#const/constants.json" with { "type": "json" };
import { SEX } from "#player/sex.js";

const ITEM_ID = Object.freeze({
  PRESENT: 1990,
  LEGION_HELMET: 2480
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Seymour's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: trading
Object.assign(NPCScript.prototype, Trader.prototype);

NPCScript.prototype.tradeNotEnoughMoney = function(player, item) {
  return "You don't have enough money.";
}

NPCScript.prototype.tradeDecline = function(player, item) {
  return "As you wish.";
}

NPCScript.prototype.tradeSuccessSell = function(player, item) {
  return "Thank you! Here is your reward.";
}

NPCScript.prototype.tradeNotEnoughItems = function(player, item) {
  return "HEY! You don't have one! Stop playing tricks on fooling me or I will give you some extra work!";
}

NPCScript.prototype.tradeNotEnoughItemsPlural = function(player, item) {
  return "HEY! You do not have so many!";
}

NPCScript.prototype.tradeDeclineSell = function(player, item) {
  return "Go and find some rats to kill!";
}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Hello, ${player.getName()}. What do you need?`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye! And remember: No running up and down in the academy!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("Well, the king doesn't send troops anymore, the academy is dreadfully low on money, and the end of the world is pretty nigh. Apart from that I am reasonably fine, I suppose.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell the Key to Adventure for 5 gold! If you are interested, tell me that you want to buy the key.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the master of this fine academy.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("Our academy has a library, a training center in the cellars and the oracle upstairs.");
      continue;
    }
    if(this.matches(input, "library")) {
      this.say("Go and read our books. Ignorance may mean death, so be careful.");
      continue;
    }
    if(this.matches(input, "train")) {
      this.say("You can try some basic things down there, but don't challenge the monsters in our arena if you are inexperienced.");
      continue;
    }
    if(this.matches(input, "center")) {
      this.say("You can try some basic things down there, but don't challenge the monsters in our arena if you are inexperienced.");
      continue;
    }
    if(this.matches(input, "cellar")) {
      this.say("You can try some basic things down there, but don't challenge the monsters in our arena if you are inexperienced.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      if(player.getLevel() < 3) {
        this.say("There are some dungeons on this isle, but almost all of them are too dangerous for you at the moment.");
      } else {
        this.say("There are some dungeons on this isle. You should be strong enough to explore them now, but make sure to take a rope with you.");
      }
      continue;
    }
    if(this.matches(input, "mission") || this.matches(input, "quest")) {
      if(player.getLevel() < 4) {
        this.say("You are pretty inexperienced. I think killing rats is a suitable challenge for you. For each fresh rat I will give you two shiny coins of gold.");
      } else {
        this.say("Well I would like to send our king a little present, but I do not have a suitable box. If you find a nice box, please bring it to me.");
      }
      continue;
    }
    if(this.matches(input, "box")) {
      this.say("Do you have a suitable present box for me?");
      return this.boxState;
    }
    if(this.matches(input, "fuck")) {
      if(player.getSex().getSex() === SEX.FEMALE) {
        this.say("For this remark I will wash your mouth with soap, young lady!");
      } else {
        this.say("For this remark I will wash your mouth with soap, young man!");
      }
      gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.YELLOW_RINGS);
      continue;
    }
    if(this.matches(input, "oracle") || this.matches(input, "vocation")) {
      this.say("You will find the oracle upstairs. Talk to the oracle as soon as you have made level 8. Choose a vocation and a new home town, and you will be sent off to the continent.");
      continue;
    }
    if(this.matches(input, "rookgaard")) {
      this.say("Here on Rookgaard we have some people, a temple, some shops, a farm and an academy.");
      continue;
    }
    if(this.matches(input, "name") || this.matches(input, "seymour")) {
      this.say("My name is Seymour, but to you I am 'Sir' Seymour.");
      continue;
    }
    if(this.matches(input, "sir")) {
      this.say("At least you know how to address a man of my importance.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}, so you are late. Hurry!`);
      continue;
    }
    if(this.matches(input, "help") || this.matches(input, "hint")) {
      this.say("I can assist you with my advice.");
      continue;
    }
    if(this.matches(input, "people")) {
      this.say("Well, there's me, Cipfried, Willie, Obi, Amber, Dallheim, Al Dee, Norma, and Hyacinth.");
      continue;
    }
    if(this.matches(input, "advice")) {
      this.say("Read the blackboard for some hints and visit the training center in the cellar.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("You can learn about Tibia's monsters in our library.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Our sewers are overrun with rats. If you own some equipment you could go down a sewer grate and fight the vermin.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("You can learn much about Tibia's gods in our library.");
      continue;
    }
    if(this.matches(input, "gamemaster") || this.matches(input, "counsellor")) {
      this.say("If you have serious problems with the game or with other people who are harassing you, contact a counsellor or a gamemaster using CTRL+R.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Hail to King Tibianus! Long live our king! Not that he cares for an old veteran who is stuck on this godforsaken island...");
      continue;
    }
    if(this.matches(input, "obi")) {
      this.say("A cousin of Thais' smith Sam. He has a shop here where you can buy most stuff an adventurer needs.");
      continue;
    }
    if(this.matches(input, "cipfried")) {
      this.say("A humble monk with healing powers, and a pupil of the great Quentin himself.");
      continue;
    }
    if(this.matches(input, "amber")) {
      this.say("A traveller from the main land. I wonder what brought her here, since no one comes here of his own free will.");
      continue;
    }
    if(this.matches(input, "willie")) {
      this.say("Willie is a fine farmer, although he has short temper.");
      continue;
    }
    if(this.matches(input, "hyacinth")) {
      this.say("A mysterious druid who lives somewhere in the wilderness. He sells precious life fluids.");
      continue;
    }
    if(this.matches(input, "dallheim")) {
      this.say("Oh good Dallheim! What a fighter he is! Without him we would be doomed.");
      continue;
    }
    if(this.matches(input, "al", "dee")) {
      this.say("He is a shop owner in the northwestern part of the village.");
      continue;
    }
    if(this.matches(input, "quentin")) {
      this.say("He is responsible for the temple in Thais.");
      continue;
    }
    if(this.matches(input, "life", "fluid")) {
      this.say("A rare magic potion that restores health.");
      continue;
    }
    if(this.matches(input, "bug")) {
      this.say("Nasty little creatures, but once you have a suitable weapon and perhaps a shield they will be no match for you.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("You need fine weapons to fight the tougher beasts. Unfortunately only the most basic weapons and armor are available here. You will have to fight some monsters to get a better weapon.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("The only magic-user on this isle is old Hyacinth.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("Oh, how I miss the crowded streets of Thais. I know one day I will get promoted and get a job at the castle... I must get out of here! The faster the better! It is people like you who are driving me mad.");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("The castle of Thais is the greatest achievement in Tibian history.");
      continue;
    }

  }

}

NPCScript.prototype.boxState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("HEY! You don't have one! Stop playing tricks on me or I will give some extra work!");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.exchangeItems(player, ITEM_ID.PRESENT, 1, ITEM_ID.LEGION_HELMET, 1)) {
    this.say("HEY! You don't have one! Stop playing tricks on me or I will give some extra work!");
    return this.baseState;
  }

  this.say("THANK YOU! Here is a helmet that will serve you well.");
  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`${player.getName()}, I am already talking to somebody else! Please wait until it is your turn.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
