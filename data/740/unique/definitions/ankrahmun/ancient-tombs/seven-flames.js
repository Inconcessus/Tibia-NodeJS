import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

// Every flame tile carries the same unique id; the puzzle is solved once a visitor has stood on all.
// Two of the seven are secret flames hidden at 33270, 32667, 15 and 33263, 32681, 14
const REQUIRED_FLAMES = 7;

// Where the teleporter sends a visitor who has lit every flame. Anyone else falls back to wherever
// the teleporter already points on the map
const REWARD = new Position(33163, 32694, 14);

// The distinct flame tiles each visitor has stepped on, forgotten when they leave the world or use
// the teleporter
const progress = new WeakMap();

const getVisited = function(player) {

  /*
   * getVisited
   * Returns the set of flame tiles the player has stood on, opening a fresh one on first touch
   */

  if(!progress.has(player)) {
    progress.set(player, new Set());
  }

  return progress.get(player);

}

export function enterFlame(tile, creature) {

  /*
   * enterFlame
   * Counts a flame the moment a player first stands on it. Stepping off and back on the same flame
   * does not count twice, so the puzzle asks for all seven distinct flames rather than seven steps
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let visited = getVisited(creature);
  let key = tile.getPosition().toString();

  if(visited.has(key)) {
    return false;
  }

  visited.add(key);

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}

export function teleport(trigger, creature) {

  /*
   * teleport
   * Carries a visitor who has stood on every flame to the reward, and everyone else to wherever the
   * teleporter points on the map. A finished run is forgotten so the next one starts over
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(getVisited(creature).size >= REQUIRED_FLAMES) {

    if(!gameServer.world.creatureHandler.teleportCreatureEffect(creature, REWARD.copy())) {
      return false;
    }

    progress.delete(creature);
    return true;

  }

  let destination = trigger.getDestination();

  if(destination === null) {
    return false;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(creature, destination)) {
    return false;
  }

  progress.delete(creature);
  return true;

}
