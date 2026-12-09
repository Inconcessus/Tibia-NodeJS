import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const MUDDY_FLOOR = 355;
const ROPE_SPOT = 384;
const ROPE_SPOT_POSITION = new Position(33368, 31756, 4);

export function enter(tile, creature) {

  /*
   * enter
   * A player standing on the hidden tile opens a rope spot in the floor beside it, the only way back up
   * out of the pit
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let ropeTile = gameServer.world.getTileFromWorldPosition(ROPE_SPOT_POSITION);

  if(ropeTile.getId() !== MUDDY_FLOOR) {
    return false;
  }

  ropeTile.replace(ROPE_SPOT);

  return true;

}

export function exit(tile, creature) {

  /*
   * exit
   * The rope spot turns back into mud once the last player steps off the hidden tile
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(Array.from(tile.getCreatures()).some(other => other instanceof Player)) {
    return false;
  }

  let ropeTile = gameServer.world.getTileFromWorldPosition(ROPE_SPOT_POSITION);

  if(ropeTile.getId() !== ROPE_SPOT) {
    return false;
  }

  ropeTile.replace(MUDDY_FLOOR);

  return true;

}
