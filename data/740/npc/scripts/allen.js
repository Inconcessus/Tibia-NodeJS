import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Allen's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Welcome to the Plank and Treasurechest Market, ${player.getName()}!`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    let input = yield;

    if(this.matches(input, "job")) {
      this.say("I run this market and sell furniture.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("My name is Allen Richardson. I am the owner of this market.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say(`It is ${gameServer.world.clock.getTimeString()}. Too bad we run out of cuckoo clocks.`);
      continue;
    }
    if(this.matches(input, "news")) {
      this.say("Sorry, no time to chat, let's trade.");
      continue;
    }
    if(this.matches(input, "offer") || this.matches(input, "goods") || this.matches(input, "do", "you", "sell") || this.matches(input, "do", "you", "have") || this.matches(input, "furniture") || this.matches(input, "equipment")) {
      this.say("At this counter you can buy chairs. What do you need?");
      continue;
    }
    if(this.matches(input, "cushioned", "chair")) {
      this.say("I can offer you a red cushioned chair or a green cushioned chair.");
      continue;
    }
    if(this.matches(input, "chair")) {
      this.say("I can offer you wooden chairs, rocking chairs, red cushioned chairs, green cushioned chairs and sofa chairs.");
      continue;
    }

  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Just a moment please, ${player.getName()}.`);
}
NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;
NPCScript.prototype.onAbandon = NPCScript.prototype.onDefocus;

export { NPCScript };
