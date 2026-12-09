import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

// Set this to the number of true tiles placed in Dipthrah's chamber: the teleporter opens only once a
// visitor has crossed every one of them without touching a false tile
const REQUIRED_TRUE_TILES = 8;

// The distinct true tiles each visitor has crossed, wiped by a false tile or by passing the teleporter
const progress = new WeakMap();

const getVisited = function(player) {

  /*
   * getVisited
   * Returns the set of true tiles the player has crossed, opening a fresh one on first touch
   */

  if(!progress.has(player)) {
    progress.set(player, new Set());
  }

  return progress.get(player);

};

export function enterTrue(tile, creature) {

  /*
   * enterTrue
   * Marks one of the true tiles as crossed the first time a player stands on it
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

  let visited = getVisited(creature);
  let key = tile.getPosition().toString();

  if(visited.has(key)) {
    return false;
  }

  visited.add(key);

  return true;

}

export function enterFalse(tile, creature) {

  /*
   * enterFalse
   * A single false tile undoes all the progress a visitor has made
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);

  // Nothing to lose: the visitor had made no progress
  if(!progress.has(creature)) {
    return false;
  }

  progress.delete(creature);

  return true;

}

export function teleport(trigger, creature) {

  /*
   * teleport
   * Carries a visitor who has crossed every true tile to the teleporter's destination; anyone else is
   * nudged three tiles south to try again, keeping whatever progress they have
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(getVisited(creature).size >= REQUIRED_TRUE_TILES) {

    let destination = trigger.getDestination();

    if(destination === null) {
      return false;
    }

    if(!gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination)) {
      return false;
    }

    progress.delete(creature);
    return true;

  }

  let here = trigger.getPosition();

  return gameServer.world.creatureHandler.teleportCreature(creature, new Position(here.x, here.y + 3, here.z));

}
