import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Yulas's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * Everything he answers, and nothing else
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "name")) {
      this.say("I am Yulas. I will be your salesperson today.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("We are into home improvement.");
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, we are not allowed to chat.");
      continue;
    }
    if(this.matches(input, "allen") || this.matches(input, "richardson")) {
      this.say("To think just because he is around here to watch what we do, he want to be considered one of us...");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("We sell furniture and equipment. At this counter you can buy tables.");
      continue;
    }
    if(this.matches(input, "table")) {
      this.say("Do you want to buy a small table, a round table, a square table or a big table?");
      continue;
    }

  }

}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the Plank and Treasurechest Market, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
