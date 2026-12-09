import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Lungelen's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function() {

  /*
   * NPCScript.onFocus
   * She is buried in her research and has no conversation to open: she says so and idles at once
   */

  this.say("Please don't disturb me, I am very busy in my recent researches. Have a nice day!");
  return null;
}

NPCScript.prototype.baseState = function*() {

  while(true) {
    switch(yield) {

    }
  }

}

export { NPCScript };
