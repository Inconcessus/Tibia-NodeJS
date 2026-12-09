import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { KAZORDOON_PARADOX } from "#data/player-storage/quests/kazordoon-paradox.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Oldrak's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome ${player.getName()}! Rarely I can welcome visitors in these days.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say(`Good bye, ${player.getName()}!`);
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "myth")) {
      this.say("There are many tales about the fearsome Hugo. It's said it is an abomination, accidently created by Yenny the Gentle. It's halve demon, halve something else and people say it's still alive after dozens of years.");
      KAZORDOON_PARADOX.learnHugoMyth(player);
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I guard this humble temple as a monument for the order of the nightmare knights.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Oldrak.");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("These plains are not safe for ordinary travellers. It will take heroes to survive here.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I can't help you, sorry!");
      continue;
    }
    if(this.matches(input, "goshnar")) {
      this.say("The greatest necromant who ever cursed our land with the steps of his feet. He was defeated by the nightmare knights.");
      continue;
    }
    if(this.matches(input, "nightmare", "knights")) {
      this.say("This ancient order was created by a circle of wise humans who were called 'the dreamers'. The order became extinct a long time ago.");
      continue;
    }
    if(this.matches(input, "extinct")) {
      this.say("Many perished in their battles against evil, some went mad, not able to stand their nightmares any longer. Others were seduced by the darkness.");
      continue;
    }
    if(this.matches(input, "dreamers")) {
      this.say("They learned the ancient art of dreamwalking from some elves they befriended.");
      continue;
    }
    if(this.matches(input, "dreamwalking")) {
      this.say("While the dreamwalkers of the elves experienenced the brightest dreams of pleasure, the humans strangely had dreams of dark omen.");
      continue;
    }
    if(this.matches(input, "dark", "omen")) {
      this.say("They dreamed of doom, destruction, talked to dead, tormented souls, and gained unwanted insight into the schemes of darkness.");
      continue;
    }
    if(this.matches(input, "schemes", "darkness")) {
      this.say("They figured out how to interpret their dark dreams and so could foresee the plans of the dark gods and their minions.");
      continue;
    }
    if(this.matches(input, "plan", "dark")) {
      this.say("Using this knowledge they formed an order to thwart these plans, and because they battled their nightmares as brave as knights, they named their order accordingly.");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("It is rumoured to open the entrance to the pits of inferno, also called the nightmare pits. Even if I knew about this secret I wouldn't tell you.");
      continue;
    }
    if(this.matches(input, "plains", "havok")) {
      this.say("Before the battles raged across them, they were called the fair plains.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`Now, it is ${gameServer.world.clock.getTimeString()}.`);
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("That's where we are. The world of Tibia.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("They created Tibia and all life on it ... and unlife, too.");
      continue;
    }
    if(this.matches(input, "unlife") || this.matches(input, "undead")) {
      this.say("Beware the foul undead!");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("A weapon of myth and legend. It was lost in ancient times ... perhaps lost forever.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("Ah, the bane of the Plains of Havoc, the hidden beast, the unbeatable foe. I live here for years and I am sure it's only a myth.");
      continue;
    }
    if(this.matches(input, "yenny")) {
      this.say("Yenny, known as the Gentle, was one of most powerfull magicwielders in ancient times and known throughout the world for her mercy and kindness.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Please wait a minute, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Take care, it's dangerous out there.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Take care, it's dangerous out there.");
}

export { NPCScript };
