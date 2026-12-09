import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Dustrunner's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * His only rule is ADDRESS -> Idle: he has nothing to say and no conversation to open
   */

  return null;

}

NPCScript.prototype.baseState = function*() {

  while(true) {
    switch(yield) {

    }
  }

}

export { NPCScript };
