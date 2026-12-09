import CONST from "#const/constants.json" with { "type": "json" };
import { BANSHEE_QUEST, SEAL } from "#data/player-storage/quests/banshee.js";
import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Position } from "#core/position.js";

const KISS_DESTINATION = new Position(32202, 31812, 7);

const SEAL_CHECKS = [
  {
    seal: SEAL.SACRIFICE,
    success: "Yessss, I can sense you have passed the seal of sacrifice. Have you passed any other seal yet?",
    failure: "You have not passed the seal of sacrifice yet. Return to me when you are better prepared."
  },
  {
    seal: SEAL.HIDDEN,
    success: "I sense you have passed the hidden seal as well. Have you passed any other seal yet?",
    failure: "You have not found the hidden seal yet. Return when you are better prepared."
  },
  {
    seal: SEAL.PLAGUE,
    success: "Oh yes, you have braved the plagueseal. Have you passed any other seal yet?",
    failure: "You have not faced the plagueseal yet. Return to me when you are better prepared."
  },
  {
    seal: SEAL.DEMONRAGE,
    success: "Ah, I can sense the power of the seal of demonrage burning in your heart. Have you passed any other seal yet?",
    failure: "You are not filled with the fury of the imprisoned demon. Return when you are better prepared."
  },
  {
    seal: SEAL.TRUE_PATH,
    success: "So, you have managed to pass the seal of the true path. Have you passed any other seal yet?",
    failure: "You have not found your true path yet. Return when you are better prepared."
  },
  {
    seal: SEAL.LOGIC,
    success: "I see! You have mastered the seal of logic. You have made the sacrifice, you have seen the unseen, you possess fortitude, you have filled yourself with power and found your path. You may ask me for my kiss now.",
    failure: "You have not found your true path yet. Return to meh when you are better prepared."
  }
];

const NPCScript = function(npc) {

  /*
   * Initializes The Queen of the Banshees's lore and seventh-seal conversation.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function() {
  this.say("Be greeted, dear visitor. Come and stay ... a while.");
}

NPCScript.prototype.onDefocus = function() {
  this.say("We will meet again.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {

    let input = yield;

    if(this.matches(input, "name")) {
      this.say("It hurts me to even think about my mortal past. Its long lost and forgotten. So don't ask me about it!");
      continue;
    }
    if(this.matches(input, "job") || this.matches(input, "stay")) {
      this.say("It is my curse to be the eternal guardian of this ancient place.");
      continue;
    }
    if(this.matches(input, "guardian")) {
      this.say("I am the guardian of the SEVENTH and final seal. The seal to open the last door before ... but perhaps it is better you see it with your own eyes.");
      continue;
    }
    if(this.matches(input, "place")) {
      this.say("It served as a temple, a source of power and ... as a sender for an ancient race in time long gone by and forgotten.");
      continue;
    }
    if(this.matches(input, "race")) {
      this.say("The race that built this edifice came to this place from the stars. They ran from an enemy even more horrible than even themselves. But they carried the seed of their own destruction in them.");
      continue;
    }
    if(this.matches(input, "seed") || this.matches(input, "destruction")) {
      this.say("This ancient race was annihilated by its own doings, that's all I know. Aeons have passed since then, but the sheer presence of this complex is still defiling and desecrating this area.");
      continue;
    }
    if(this.matches(input, "complex")) {
      this.say("Its constructors were too strange for you or even me to understand. We cannot know what this ... thing they have built was supposed to be good for. All I can feel is a constant twisting and binding of souls, though that is probably only a side-effect.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("The place you know as the Ghostlands had a different name once ... and many names thereafter. Too many for me to remember them all.");
      continue;
    }
    if(this.matches(input, "banshee")) {
      this.say("They are my maidens. They give me comfort in my eternal vigil over the last seal.");
      continue;
    }
    if(this.matches(input, "seventh") || this.matches(input, "seventh", "seal") || this.matches(input, "last")) {
      if(player.getLevel() < 60) {
        this.say("You are not experienced enough to master the challenges ahead or to receive knowledge about the seventh seal. Go and learn more before asking me again.");
        return null;
      }

      this.say("If you have passed the first six seals and entered the blue fires that lead to the chamber of the seal you might receive my kiss ... It will open the last seal. Do you think you are ready?");
      return this.sealReviewState;
    }
    if(this.matches(input, "kiss")) {
      if(player.isInCombat()) {
        this.say("You have spilled too much blood recently and the dead are hungry for your soul. Perhaps return when you regained you inner balance.");
        return null;
      }

      if(BANSHEE_QUEST.hasKiss(player)) {
        this.say("You have already received my kiss. You should know better then to ask for it.");
      } else {
        this.say("To receive my kiss you have to pass all other seals first.");
      }
      continue;
    }
    if(this.matches(input, "seal")) {
      this.say("I am the guardian of the SEVENTH and final seal. The seal to open the last door before ... but perhaps it is better you see it with your own eyes.");
      continue;
    }

  }

}

NPCScript.prototype.sealReviewState = function*({ player }) {

  let index = 0;

  while(index < SEAL_CHECKS.length) {

    let input = yield;

    if(input === "no") {
      this.say("Then try to be better prepared next time we meet.");
      return this.baseState;
    }

    if(input !== "yes") {
      continue;
    }

    let check = SEAL_CHECKS[index];

    if(!BANSHEE_QUEST.hasPassedSeal(player, check.seal)) {
      this.say(check.failure);
      return this.baseState;
    }

    this.say(check.success);
    index++;

  }

  return this.kissRequestState;

}

NPCScript.prototype.kissRequestState = function*({ player }) {

  while(true) {

    let input = yield;

    if(input === "no") {
      this.say("Then try to be better prepared next time we meet.");
      return this.baseState;
    }

    if(input !== "kiss") {
      continue;
    }

    if(player.isInCombat()) {
      this.say("You have spilled too much blood recently and the dead are hungry for your soul. Perhaps return when you regained you inner balance.");
      return null;
    }

    if(BANSHEE_QUEST.hasKiss(player)) {
      this.say("You have already received my kiss. You should know better then to ask for it.");
      return this.baseState;
    }

    this.say("Are you prepared to receive my kiss, even though this will mean that your death as well as a part of your soul will forever belong to me, my dear?");
    return this.kissConfirmationState;

  }

}

NPCScript.prototype.kissConfirmationState = function*({ player }) {

  let input = yield;

  if(input !== "yes") {
    this.say("Perhaps it is the better choice for you, my dear.");
    return this.baseState;
  }

  this.say("So be it! Hmmmmmm...");
  BANSHEE_QUEST.grantKiss(player);
  gameServer.world.creatureHandler.teleportCreature(player, KISS_DESTINATION);
  gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

  return this.baseState;

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Wait as patiently as death is waiting for you!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Yes, flee from death. But know it shall be always one step behind you.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Yes, flee from death. But know it shall be always one step behind you.");
}

export { NPCScript };
