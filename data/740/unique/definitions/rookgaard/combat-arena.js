import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ SWITCH_OFF: 1945, SWITCH_ON: 1946, WALL: 1039 });
const BUG_POSITION = new Position(32088, 32149, 5);
const WOLF_POSITION = new Position(32090, 32149, 5);
const TROLL_POSITION = new Position(32092, 32149, 5);
const SPIDER_POSITION = new Position(32094, 32149, 5);

export default function(player, item) {

  let position;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_BUG_LEVER: position = BUG_POSITION; break;
    case UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_WOLF_LEVER: position = WOLF_POSITION; break;
    case UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_TROLL_LEVER: position = TROLL_POSITION; break;
    case UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_SPIDER_LEVER: position = SPIDER_POSITION; break;
    default: return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(position);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(ITEM_ID.WALL)) {
    tile.removeItem(ITEM_ID.WALL);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(ITEM_ID.WALL)) {
    tile.addItem(ITEM_ID.WALL);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;
}
