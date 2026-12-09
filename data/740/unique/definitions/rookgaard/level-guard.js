import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Turns players below level 2 back, dropping them one tile south onto the floor below the guard tile
   */

  if(!(creature instanceof Player) || creature.getLevel() >= 2) {
    return false;
  }

  let destination = trigger.getPosition().south().down();

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  gameServer.world.sendMagicEffect(destination, CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
