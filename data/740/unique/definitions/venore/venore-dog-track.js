import { Monster } from "#creatures/monster.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  STALAGMITES: 386,
  BRAZIER_LIT: 1484,
  BRAZIER_UNLIT: 1485,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

// Stalagmite positions use the server's inverted floor coordinate: map Z=6 becomes 9
const STALAGMITE_POSITIONS = [
  new Position(32915, 32080, 9),
  new Position(32915, 32076, 9)
];

const BRAZIER_POSITIONS = new Map([
  [ UNIQUE_ID.VENORE_BRAZIER_TILE_NORTH, new Position(32915, 32078, 10) ],
  [ UNIQUE_ID.VENORE_BRAZIER_TILE_SOUTH, new Position(32915, 32079, 10) ]
]);

const activeBrazierTriggers = new WeakSet();

function transformBrazier(trigger, fromId, toId) {

  /*
   * transformBrazier
   * Flips the brazier paired with the trigger tile between lit and unlit, if it is not already there
   */

  let tile = gameServer.world.getTileFromWorldPosition(BRAZIER_POSITIONS.get(trigger.getUniqueId()));
  let brazier = tile.getItem(fromId);

  if(brazier === null) {
    return tile.getItem(toId) !== null;
  }

  return brazier.transform(toId) !== null;

}

function unlightBrazierWhenClear(trigger) {

  /*
   * unlightBrazierWhenClear
   * Extinguishes the brazier once the tile is clear, waiting while a triggering monster still stands on it
   */

  if(Array.from(trigger.getCreatures()).some(creature => creature instanceof Monster)) {
    trigger.once("exit", unlightBrazierWhenClear);
    return;
  }

  activeBrazierTriggers.delete(trigger);
  transformBrazier(trigger, ITEM_ID.BRAZIER_LIT, ITEM_ID.BRAZIER_UNLIT);

}

export function useStalagmiteLever(player, item) {

  /*
   * useStalagmiteLever
   * Pulls down both stalagmite barriers permanently, until the world is reloaded
   */

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let removed = false;

  for(let position of STALAGMITE_POSITIONS) {
    if(gameServer.world.getTileFromWorldPosition(position).removeItem(ITEM_ID.STALAGMITES, 1)) {
      removed = true;
    }
  }

  if(!removed) {
    return false;
  }

  item.transform(ITEM_ID.SWITCH_ON);

  return true;

}

export function enterBrazierTile(trigger, creature) {

  /*
   * enterBrazierTile
   * A monster crossing either pressure tile lights the brazier paired with that tile
   */

  if(!(creature instanceof Monster)) {
    return false;
  }

  if(!transformBrazier(trigger, ITEM_ID.BRAZIER_UNLIT, ITEM_ID.BRAZIER_LIT)) {
    return false;
  }

  if(!activeBrazierTriggers.has(trigger)) {
    activeBrazierTriggers.add(trigger);
    trigger.once("exit", unlightBrazierWhenClear);
  }

  return true;

}
