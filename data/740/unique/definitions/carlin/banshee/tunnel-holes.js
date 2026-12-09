import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";

const HOLE = 392;

// Each chokepoint of the tunnel under the barrier closes the pick hole above it, back to the ground it
// was dug from, so the next visitor has to dig through again
const HOLES = new Map([
  [ UNIQUE_ID.CARLIN_BANSHEE_TUNNEL_NORTH_TILE, { position: new Position(32266, 31892, 3), ground: 354 } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TUNNEL_SOUTH_TILE, { position: new Position(32266, 31916, 3), ground: 351 } ]
]);

export function enter(tile, creature) {

  /*
   * enter
   * Closes the pick hole above the chokepoint a player walks through
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let hole = HOLES.get(tile.getUniqueId());
  let holeTile = gameServer.world.getTileFromWorldPosition(hole.position);

  if(holeTile.getId() !== HOLE) {
    return false;
  }

  holeTile.replace(hole.ground);

  return true;

}
