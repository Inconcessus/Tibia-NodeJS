import CONST from "#const/constants.json" with { "type": "json" };

import { Position } from "#core/position.js";

// The mad mage demands his fruits from left to right in the order his book names them
const OFFERINGS = [
  { position: new Position(32476, 31900, 11), itemId: 2682 },
  { position: new Position(32477, 31900, 11), itemId: 2676 },
  { position: new Position(32478, 31900, 11), itemId: 2679 },
  { position: new Position(32479, 31900, 11), itemId: 2674 },
  { position: new Position(32480, 31900, 11), itemId: 2681 },
  { position: new Position(32481, 31900, 11), itemId: 2678 }
];

export function useLever(player, item) {

  /*
   * useLever
   * Reveals the ladder up once every counter carries the fruit that belongs on it, or takes it down
   */

  const SWITCH_OFF = 1945;
  const SWITCH_ON = 1946;
  const LADDER = 1386;
  const LADDER_POSITION = new Position(32476, 31904, 11);

  // A lever with an action of its own owns its swing, so it points the other way itself
  if(item.getId() === SWITCH_ON) {
    item.transform(SWITCH_OFF);
  } else {
    item.transform(SWITCH_ON);
  }

  let ladderTile = gameServer.world.getTileFromWorldPosition(LADDER_POSITION);

  // Pulling the lever a second time takes the way up away again
  if(ladderTile.hasItem(LADDER)) {
    ladderTile.removeItem(LADDER, 1);
    return true;
  }

  let tiles = new Array();

  for(let offering of OFFERINGS) {

    let tile = gameServer.world.getTileFromWorldPosition(offering.position);

    if(!tile.hasItem(offering.itemId)) {
      return true;
    }

    tiles.push({ tile: tile, offering: offering });

  }

  for(let { tile, offering } of tiles) {
    tile.removeItem(offering.itemId, 1);
    gameServer.world.sendMagicEffect(offering.position, CONST.EFFECT.MAGIC.MAGIC_RED);
  }

  ladderTile.addItem(LADDER);

  return true;

}
