import CONST from "#const/constants.json" with { "type": "json" };

import { Position } from "#core/position.js";

const CRATE = 1739;
const LADDER = 1386;
const LADDER_POSITION = new Position(32478, 31904, 10);

export function useLever(player, item) {

  /*
   * useLever
   * Hands the room the one crate its riddle turns on: only its weight on the plate opens the way up
   */

  const CRATE_POSITION = new Position(32479, 31901, 10);

  gameServer.world.getTileFromWorldPosition(CRATE_POSITION).addItem(CRATE);
  gameServer.world.sendMagicEffect(CRATE_POSITION, CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}

export function add(trigger, thing) {

  /*
   * add
   * The plate in the corner: a crate laid on it reveals the ladder up, anything else is left be
   */

  if(thing.getId() !== CRATE) {
    return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(LADDER_POSITION);

  if(tile.hasItem(LADDER)) {
    return false;
  }

  return tile.addItem(LADDER);

}

export function remove(trigger, thing) {

  /*
   * remove
   * Lifting the crate off the plate takes the ladder away, unless another crate still holds it
   */

  if(thing.getId() !== CRATE) {
    return false;
  }

  // Another crate is still weighing the plate down: the way up stays open
  if(trigger.hasItem(CRATE)) {
    return false;
  }

  return gameServer.world.getTileFromWorldPosition(LADDER_POSITION).removeItem(LADDER, 1);

}
