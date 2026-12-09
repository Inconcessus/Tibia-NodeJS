import CONST from "#const/constants.json" with { "type": "json" };

import { Position } from "#core/position.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";

// Where each sacrificial stone outside Dracona sends the offerings laid on it
const DESTINATIONS = new Map([
  [ UNIQUE_ID.AB_DENDRIEL_SACRIFICIAL_STONE_NORTH, new Position(32775, 31595, 8) ],
  [ UNIQUE_ID.AB_DENDRIEL_SACRIFICIAL_STONE_SOUTH, new Position(32800, 31605, 8) ]
]);

export default function onAdd(tile, thing) {

  /*
   * onAdd
   * An item laid on a sacrificial stone vanishes and reappears inside Dracona
   */

  if(!thing.isMoveable()) {
    return false;
  }

  let position = DESTINATIONS.get(tile.getUniqueId());
  let destination = gameServer.world.getTileFromWorldPosition(position);

  destination.addThing(tile.removeThing(thing, thing.getCount()));

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  gameServer.world.sendMagicEffect(position, CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
