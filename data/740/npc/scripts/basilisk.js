import CONST from "#const/constants.json" with { "type": "json" };

import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes the basilisk of Kazordoon, which answers a greeting with a hiss and nothing else
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {

  /*
   * NPCScript.onFocus
   * Hisses at whoever speaks to it and refuses the conversation
   */

  gameServer.world.sendMagicEffect(this.npc.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return null;

}

export { NPCScript };
