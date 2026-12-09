import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

export function enter(trigger, creature) {

  /*
   * enter
   * The way out: drops whoever steps on it back at the crossing below with a puff of smoke
   */

  const RETURN_POSITION = new Position(32566, 31959, 14);

  if(!(creature instanceof Player)) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(creature, RETURN_POSITION)) {
    return false;
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.POFF);

  return true;

}
