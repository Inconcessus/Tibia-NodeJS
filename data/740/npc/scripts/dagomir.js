import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dagomir's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * He is interrupted on the toilet and the Idle on his rule ends the conversation at once
   */

  this.say("Wha... what?? HOW DARE YOU!!?? LEAVE ME ALONE ON MY TOILET AT ONCE!");

  return null;

}

NPCScript.prototype.baseState = function*() {

  while(true) {
    switch(yield) {

    }
  }

}

export { NPCScript };
