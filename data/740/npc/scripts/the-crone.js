import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes The Crone, exiled handmaiden of Vashresamun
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
      this.say("I don't remember my name, neither my days as a mortal.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("Once I was Vashresamun's favourite handmaiden. But I have fallen from her grace and now I am exiled from her tomb.");
      continue;
    }
    if(this.matches(input, "grace") || this.matches(input, "fallen") || this.matches(input, "exiled")) {
      this.say("Do not ask about that, mortal. Memories bring too much grief.");
      continue;
    }
    if(this.matches(input, "vashresamun")) {
      this.say("I mourn the dark day I was exiled from her tomb.");
      continue;
    }
    if(this.matches(input, "tomb")) {
      this.say("Her tomb is sealed and can only be entered by a certain melody.");
      continue;
    }
    if(this.matches(input, "melody")) {
      this.say("Vashresamun erased the memory of the tune from my mind, I only remember its name: the secret of the rose garden.");
      continue;
    }

  }

}

NPCScript.prototype.onFocus = function(player) {
  this.say(`Be greeted, ${player.getName()}... mortal`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Patience, mortal ${player.getName()}.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Good bye.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Good bye.");
}

export { NPCScript };
