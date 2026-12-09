import CONST from "#const/constants.json" with { "type": "json" };
import { Tile } from "#world/tile.js";

export default function useFishingRod(player, item, tile) {

  /*
   * Function useFishingRod
   * Function called when a fishing rod is used on a water tile
   */

  // Only tiles can be fished: a container or equipment slot has no water
  if(!(tile instanceof Tile)) {
    return;
  }

  let t = tile.getTopItem();

  if(!(t instanceof Tile)) {
    return;
  }

  if(t.getName() !== "water") {
    return;
  }

  gameServer.world.sendMagicEffect(tile.position, CONST.EFFECT.MAGIC.LOSEENERGY);

  if(Math.roll(0.1)) {
    player.addThing(gameServer.database.createThing(2667).setCount(1));
  }

}
