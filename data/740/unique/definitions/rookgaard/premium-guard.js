import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";

export default function onEnter(trigger, creature) {

  /*
   * onEnter
   * Returns free-account players three tiles to the east when they cross the premium boundary
   */

  if(!(creature instanceof Player) || creature.isPremium()) {
    return false;
  }

  let destination = creature.getPosition().addVector(3, 0, 0);

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
