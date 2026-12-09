import CONST from "#const/constants.json" with { "type": "json" };
import { Position } from "#core/position.js";

// The tiles the trap floods with energy fields when the lever is pulled
const FIELD_POSITIONS = [
  new Position(32486, 31626, 2),
  new Position(32487, 31626, 2),
  new Position(32488, 31626, 2),
  new Position(32486, 31627, 2),
  new Position(32487, 31627, 2),
  new Position(32486, 31628, 2),
  new Position(32487, 31628, 2),
  new Position(32486, 31629, 2),
  new Position(32487, 31629, 2),
  new Position(32488, 31629, 2),
  new Position(32486, 31630, 2),
  new Position(32487, 31630, 2),
  new Position(32488, 31630, 2)
];

export default function useLever(player, item) {

  /*
   * useLever
   * A one-shot Maze of the Lost Souls snare: floods the surrounding tiles with permanent energy fields
   */

  const ENERGY_FIELD = 1491;
  const LEVER_POSITION = new Position(32488, 31628, 2);

  for(let position of FIELD_POSITIONS) {
    // Laid directly rather than through createField, which refuses a tile a creature stands on
    let tile = gameServer.world.getTileFromWorldPosition(position);
    tile.addMagicField(gameServer.database.createThing(ENERGY_FIELD));
  }

  gameServer.world.sendMagicEffect(LEVER_POSITION, CONST.EFFECT.MAGIC.POFF);
  item.remove();

  return true;

}
