import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { VOCATION } from "#player/vocation.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Pushes non-sorcerers two tiles to the east when they cross the guild boundary
   */

  // isBaseVocation covers both sorcerers and promoted master sorcerers
  if(!(creature instanceof Player) || creature.getVocation().isBaseVocation(VOCATION.SORCERER)) {
    return false;
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  let destination = new Position(32308, 32267, 8);

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
