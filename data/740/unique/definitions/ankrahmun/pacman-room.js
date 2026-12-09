import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const SANDSTONE_WALL = 1061;
const WALL_POSITION = new Position(33211, 32698, 2);

// Pacman-style wrap: each edge tile carries a walker to the tile just inside the opposite wall
const WARP_DESTINATIONS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_PACMAN_ROOM_WEST_WARP, new Position(33225, 32699, 1) ],
  [ UNIQUE_ID.ANKRAHMUN_PACMAN_ROOM_EAST_WARP, new Position(33199, 32699, 1) ]
]);

export function enterWarp(trigger, creature) {

  /*
   * enterWarp
   * Carries a player who steps onto an edge tile across to the opposite side of the pacman room
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  if(!WARP_DESTINATIONS.has(trigger.getUniqueId())) {
    return false;
  }

  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.creatureHandler.teleportCreature(creature, WARP_DESTINATIONS.get(trigger.getUniqueId()).copy());
  gameServer.world.sendMagicEffect(creature.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);

}

export function use(player, item) {

  /*
   * use
   * The painting swings the sandstone wall of the pacman room aside for ten seconds, after which it
   * settles back into place. Using it again while the wall is already open does nothing
   */

  let wallTile = gameServer.world.getTileFromWorldPosition(WALL_POSITION);

  if(!wallTile.removeItem(SANDSTONE_WALL)) {
    return false;
  }

  gameServer.world.sendMagicEffect(WALL_POSITION, CONST.EFFECT.MAGIC.POFF);

  // The wall settles back once the ten seconds are up, unless it has returned already
  gameServer.world.eventQueue.addEventSeconds(function() {

    let tile = gameServer.world.getTileFromWorldPosition(WALL_POSITION);

    if(!tile.hasItem(SANDSTONE_WALL)) {
      tile.addItem(SANDSTONE_WALL);
    }

  }, 10);

  return true;

}
