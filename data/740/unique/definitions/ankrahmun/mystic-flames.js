import CONST from "#const/constants.json" with { "type": "json" };

import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

// The pair of mystic flames linking the tower top and the cellar beneath it
const DESTINATIONS = new Map([
  [ UNIQUE_ID.ANKRAHMUN_MYSTIC_FLAME_TOWER, new Position(33192, 32846, 7) ],
  [ UNIQUE_ID.ANKRAHMUN_MYSTIC_FLAME_CELLAR, new Position(33195, 32852, 11) ]
]);

export function enter(tile, creature) {

  /*
   * enter
   * Carries a creature stepping into the flame to the other end of the pair
   */

  return gameServer.world.creatureHandler.teleportCreatureEffect(creature, DESTINATIONS.get(tile.getUniqueId()));

}

export function add(tile, thing) {

  /*
   * add
   * Carries an item dropped into the flame to the other end of the pair
   */

  if(!thing.isMoveable()) {
    return false;
  }

  let position = DESTINATIONS.get(tile.getUniqueId());

  gameServer.world.getTileFromWorldPosition(position).addThing(tile.removeThing(thing, thing.getCount()));

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.TELEPORT);

  return true;

}
