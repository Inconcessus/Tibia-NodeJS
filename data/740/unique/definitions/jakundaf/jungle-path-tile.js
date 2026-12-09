import CONST from "#const/constants.json" with { "type": "json" };

import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";

export default function onEnter(tile, creature) {

  /*
   * onEnter
   * Marks the first time a player reaches the end of the overgrown path with a green sparkle
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(creature.storage.getStorage(PLAYER_STORAGE.JAKUNDAF_JUNGLE_PATH) !== null) {
    return false;
  }

  creature.setStorage(PLAYER_STORAGE.JAKUNDAF_JUNGLE_PATH, 1);
  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  return true;

}
