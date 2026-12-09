import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { InsultHandler } from "#npc/npc-trait-insult-handler.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Barbara's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

// Composed behaviour: insult handling
Object.assign(NPCScript.prototype, InsultHandler.prototype);

NPCScript.prototype.applyInsultPunishment = function(player) {
  player.setHealth(1, this.npc);
}

NPCScript.prototype.onFocus = function() {
  this.say("MIND YOUR MANNERS COMMONER! To address the queen greet with her title!");
}

NPCScript.prototype.onDefocus = function() {
  this.say("LONG LIVE THE QUEEN! You may leave now!");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.isInsult(input)) {
      this.punishInsult(player);
    }
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Wait for your audience ${player.getName()}!`);
}
NPCScript.prototype.onIdle = function(player) {
  this.say("LONG LIVE THE QUEEN!");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("LONG LIVE THE QUEEN!");
}

export { NPCScript };
