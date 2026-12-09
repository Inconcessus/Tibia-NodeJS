import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";

export default function onEnter(tile, creature) {

  /*
   * onEnter
   * The druid's nature magic regrows the cut jungle grass and shoves the intruder back east
   */

  const CUT_JUNGLE_GRASS = 2781;
  const JUNGLE_GRASS = 2782;

  if(!(creature instanceof Player)) {
    return false;
  }

  let grass = tile.getItem(CUT_JUNGLE_GRASS);

  if(grass === null) {
    return true;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
  gameServer.world.creatureHandler.teleportCreature(creature, tile.getPosition().east());
  grass.transform(JUNGLE_GRASS);

  return true;

}
