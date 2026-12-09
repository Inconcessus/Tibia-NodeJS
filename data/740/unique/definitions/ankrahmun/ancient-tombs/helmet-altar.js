import CONST from "#const/constants.json" with { "type": "json" };

import { ITEM_ID } from "./ancient-tombs-quest.js";

// The same seven pieces the sarcophagi hand out, which is the only list of them there is
const PIECES = Object.values(ITEM_ID);

const collectPieces = function(tile) {

  /*
   * collectPieces
   * Returns one of each of the seven pieces lying on the altar, or null while one is still missing
   */

  let pieces = new Array();

  for(let id of PIECES) {

    let piece = tile.getItem(id);

    if(piece === null) {
      return null;
    }

    pieces.push(piece);

  }

  return pieces;

}

export function add(trigger, thing) {

  /*
   * add
   * Fuses the seven pieces into the helmet the moment the last is laid down; anything else is left be
   */

  const HELMET_OF_THE_ANCIENTS = 2342;

  if(!PIECES.includes(thing.getId())) {
    return false;
  }

  let pieces = collectPieces(trigger);

  if(pieces === null) {
    return false;
  }

  // The helmet is laid down before the pieces are taken away: a fusing that cannot finish costs
  // nobody the seven things they carried here
  if(!trigger.addItem(HELMET_OF_THE_ANCIENTS)) {
    return false;
  }

  for(let piece of pieces) {
    piece.remove();
  }

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.MAGIC_BLUE);

  return true;

}
