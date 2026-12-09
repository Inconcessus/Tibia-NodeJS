import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { MISSION, POSTMAN, UNIFORM } from "#data/player-storage/quests/postman.js";

const SAMPLES = new Map([
  [ "sniff banana", { "item": 2219, "dislike": 3 } ],
  [ "sniff fur", { "item": 2220, "dislike": 2 } ],
  [ "sniff cheese", { "item": 2235, "dislike": 1 } ]
]);
const MEAT = 2666;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Noodles's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function() {
  this.say("<sniff> Woof! <sniff>");
}

NPCScript.prototype.onDefocus = function() {
  this.say("Woof! <wiggle>");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {

    let input = yield;

    if(this.matches(input, "how", "are", "you") || this.matches(input, "king") || this.matches(input, "tibianus")) {
      this.say("Wooooof! <wiggle> <wiggle> <wiggle>");
      continue;
    }
    if(this.matches(input, "cat") || this.matches(input, "queen") || this.matches(input, "eloise")) {
      this.say("GRRRRRRR! WOOOOOOF! WOOOOOF! WOOOOOF!");
      continue;
    }
    if(this.matches(input, "th")) {
      this.say("<sniff>");
      continue;
    }
    if(this.matches(input, "ar")) {
      this.say("Woof!");
      continue;
    }
    if(this.matches(input, "bo")) {
      this.say("<wiggle>");
      continue;
    }
    if(this.matches(input, "an")) {
      this.say("Grrrr!");
      continue;
    }
    if(this.matches(input, "go")) {
      this.say("Woof! Woof!");
      continue;
    }

    if(this.matches(input, "pork")) {
      if(gameServer.world.exchangeSystem.takeItems(player, MEAT, 1)) {
        this.say("Woof! Woof! <wiggle> <drool> <sniff> <gnaw>");
      }
      continue;
    }

    if(this.matches(input, "ferumbras")) {
      this.say("Meeep! Meeep!");
      continue;
    }

    if(!SAMPLES.has(input)) {
      continue;
    }

    if(POSTMAN.getMission(player, MISSION.UNIFORMS) !== UNIFORM.TEST_NOODLES) {
      this.say("Woof!");
      return null;
    }

    let sample = SAMPLES.get(input);
    let assignment = POSTMAN.getNoodlesDislike(player);

    this.say("<sniff> <sniff>");
    return yield* this.sampleState({ player }, sample, assignment);
  }

}

NPCScript.prototype.sampleState = function*({ player }, sample, assignment) {

  while(true) {
    if(!this.matches(yield, "like that")) {
      continue;
    }

    if(!gameServer.world.exchangeSystem.hasItems(player, sample.item, 1)) {
      continue;
    }

    if(sample.dislike === assignment) {
      this.say("Meeep! Grrrrr! <spits>");
      POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.REPORT_NOODLES);
      return null;
    }

    this.say("Woof!");
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Grrr! Woof!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Woof?? <sniff> <sniff>");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Woof?? <sniff> <sniff>");
}

export { NPCScript };
