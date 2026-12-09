import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { Position } from "#core/position.js";

const PATH_OF_DECAY = new Position(33397, 32836, 1);

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Cobra's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Opens the path of decay only for a visitor who still bears the mark of the cobra, left on them by
   * the tile before it fades. Anyone else is turned away
   */

  if(!player.conditionHandler.hasCondition(CONST.CONDITION.MARK_OF_THE_COBRA)) {
    this.say("Begone! Hissssss! You bear not the mark of the cobra!");
    return null;
  }

  this.say("Venture the path of decay!");

  if(gameServer.world.creatureHandler.teleportCreature(player, PATH_OF_DECAY.copy())) {
    gameServer.world.sendMagicEffect(player.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  }

  return null;

}

NPCScript.prototype.baseState = function*() {

  while(true) {
    yield;
  }

}

NPCScript.prototype.onBusy = function(player) {
  this.say("Sssssilence!");
}
NPCScript.prototype.onIdle = function(player) {
  this.say("Hissssssssss.");
}
NPCScript.prototype.onAbandon = function(player) {
  this.say("Hissssssssss.");
}

export { NPCScript };
