import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "#player/player.js";

export default function onEnter(tile, creature) {

  /*
   * onEnter
   * A player stepping on the tile is sent to the floor at z - 1 and marked with blue magic on arrival
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(creature, tile.getPosition().down())) {
    return false;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
