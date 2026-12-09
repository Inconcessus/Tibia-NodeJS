import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const LETTER = 2597;

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Penny's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  let title = player.getSex().isFemale() ? "Lady" : "Sir";
  this.say(`Welcome home, ${title} ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("May Justice be with you!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "letter")) {
      gameServer.world.exchangeSystem.giveItems(player, LETTER, 1);
      this.say("Here you are.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am miss Penny, your secretary.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I'm your secretary. I'm organizing all those criminal records and your mail.");
      continue;
    }
    if(this.matches(input, "criminal") || this.matches(input, "record")) {
      this.say("<Sigh> It's an evil world, isn't it?");
      continue;
    }
    if(this.matches(input, "mail")) {
      this.say("You can get a letter from me.");
      continue;
    }

  }

}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

NPCScript.prototype.onBusy = function(player) {
  let title = player.getSex().isFemale() ? "Lady" : "Sir";
  this.say(`Just a minute, ${title} ${player.getName()}.`);
}

export { NPCScript };
