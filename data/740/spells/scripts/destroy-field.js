import CONST from "#const/constants.json" with { "type": "json" };
import { FIELDS } from "#data/items/identifiers.js";

// Every field the rune takes off a tile: the table is the one the fields are laid from
const DESTROYABLE = Object.values(FIELDS);

export default function onCast(source, target, properties) {

  /*
   * onCast
   * Callback fired when the spell is cast from source to target: removes a magic field from the target tile
   */

  let tile = gameServer.world.getTileFromWorldPosition(target.getPosition());

  if(tile === null) {
    return false;
  }

  let thing = tile.peekIndex(0);

  // There is no magic field on the tile
  if(thing === null || !DESTROYABLE.includes(thing.id)) {
    gameServer.world.sendMagicEffect(source.getPosition(), CONST.EFFECT.MAGIC.POFF);
    return false;
  }

  gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.POFF);
  tile.removeIndex(0, 1);
  tile.refresh();

  return true;

}
