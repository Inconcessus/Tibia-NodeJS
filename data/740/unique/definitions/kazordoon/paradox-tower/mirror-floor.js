import { Position } from "#core/position.js";

const SWITCH_LEFT = 1945;
const SWITCH_RIGHT = 1946;

const LEVER_POSITIONS = [
  new Position(32476, 31900, 9),
  new Position(32477, 31900, 9),
  new Position(32478, 31900, 9),
  new Position(32479, 31900, 9),
  new Position(32480, 31900, 9),
  new Position(32481, 31900, 9)
];

// The mirrored book reads "right rightleft leftright left" from left to right
const SOLUTION = [
  SWITCH_RIGHT,
  SWITCH_RIGHT,
  SWITCH_LEFT,
  SWITCH_LEFT,
  SWITCH_RIGHT,
  SWITCH_LEFT
];

export function useConfirmLever(player, item) {

  /*
   * useConfirmLever
   * Reveals the ladder up when the six levers stand as the mirrored book demands, or takes it down
   */

  const LADDER = 1386;
  const LADDER_POSITION = new Position(32476, 31904, 9);

  // A lever with an action of its own owns its swing, so the confirm lever points the other way itself
  if(item.getId() === SWITCH_RIGHT) {
    item.transform(SWITCH_LEFT);
  } else {
    item.transform(SWITCH_RIGHT);
  }

  let ladderTile = gameServer.world.getTileFromWorldPosition(LADDER_POSITION);

  // Pulling the lever a second time takes the way up away again
  if(ladderTile.hasItem(LADDER)) {
    ladderTile.removeItem(LADDER, 1);
    return true;
  }

  for(let [ index, position ] of LEVER_POSITIONS.entries()) {

    if(!gameServer.world.getTileFromWorldPosition(position).hasItem(SOLUTION[index])) {
      return true;
    }

  }

  ladderTile.addItem(LADDER);

  return true;

}
