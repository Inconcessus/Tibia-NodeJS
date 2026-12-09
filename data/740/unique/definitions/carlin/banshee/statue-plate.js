import CONST from "#const/constants.json" with { "type": "json" };

import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const STATUE = 1443;
const STATUE_POSITION = new Position(32255, 31837, 6);

// The sealed cell under the statue, where its guardian waits
const CELL_POSITION = new Position(32255, 31837, 5);

export function enter(tile, creature) {

  /*
   * enter
   * A player stepping before the statue shatters it, and whatever waits in the sealed cell below rises
   * in its place
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let statueTile = gameServer.world.getTileFromWorldPosition(STATUE_POSITION);

  if(!statueTile.removeItem(STATUE)) {
    return false;
  }

  gameServer.world.sendMagicEffect(STATUE_POSITION, CONST.EFFECT.MAGIC.POFF);

  let cell = gameServer.world.getTileFromWorldPosition(CELL_POSITION);

  for(let guardian of Array.from(cell.getCreatures())) {
    gameServer.world.creatureHandler.teleportCreature(guardian, STATUE_POSITION);
  }

  for(let thing of Array.from(cell.getItems())) {
    if(thing.isMoveable()) {
      statueTile.addThing(cell.removeThing(thing, thing.getCount()));
    }
  }

  return true;

}
