import CONST from "#const/constants.json" with { "type": "json" };

import { Position } from "#core/position.js";

// Joining white and black: each knight of the board is laid at the feet of the other one's statue
const PIECES = [
  { position: new Position(32479, 31903, 12), itemId: 2634 },
  { position: new Position(32478, 31903, 12), itemId: 2628 }
];

export function useLever(player, item) {

  /*
   * useLever
   * Reveals the ladder up when both knights are joined at the statues, or takes it back down
   */

  const SWITCH_OFF = 1945;
  const SWITCH_ON = 1946;
  const LADDER = 1386;
  const LADDER_POSITION = new Position(32479, 31904, 12);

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

  for(let piece of PIECES) {

    let tile = gameServer.world.getTileFromWorldPosition(piece.position);

    if(!tile.hasItem(piece.itemId)) {
      return true;
    }

    tiles.push({ tile: tile, piece: piece });

  }

  // The two knights are joined into the way up: they are taken from the board
  for(let { tile, piece } of tiles) {
    tile.removeItem(piece.itemId, 1);
    gameServer.world.sendMagicEffect(piece.position, CONST.EFFECT.MAGIC.MAGIC_BLUE);
  }

  ladderTile.addItem(LADDER);

  return true;

}
