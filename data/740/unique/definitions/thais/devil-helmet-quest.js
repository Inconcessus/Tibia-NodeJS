import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SEWER_GRATE: 430,
  WALL_REMOVED: 1026,
  WALL_ADDED: 1032,
  SILVER_KEY: 2088,
  SMALL_SAPPHIRE: 2146,
  HALBERD: 2381,
  DEVIL_HELMET: 2462,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946
});

const WALL_REMOVAL_POSITIONS = Array.from(
  { length: 9 },
  (_, index) => new Position(32601 - index, 32103, 1)
);
const WALL_ADDITION_POSITIONS = [
  new Position(32592, 32104, 1),
  new Position(32592, 32105, 1),
  new Position(32592, 32106, 1)
];
const SEWER_GRATE_POSITION = new Position(32482, 32170, 1);

const activeSewerGrateTriggers = new WeakSet();

function useWallRelocationLever(player, item) {

  /*
   * useWallRelocationLever
   * Moves the wall from the removal row to the addition row, rolling back if any tile refuses
   */

  if(item.getId() !== ITEM_ID.SWITCH_OFF) {
    return false;
  }

  let removalTiles = WALL_REMOVAL_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));
  let additionTiles = WALL_ADDITION_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));

  if(removalTiles.some(tile => !tile.hasItem(ITEM_ID.WALL_REMOVED)) || additionTiles.some(tile => tile.hasItem(ITEM_ID.WALL_ADDED))) {
    return false;
  }

  let removedTiles = new Array();

  for(let tile of removalTiles) {
    if(tile.removeItem(ITEM_ID.WALL_REMOVED)) {
      removedTiles.push(tile);
      continue;
    }

    for(let removedTile of removedTiles) {
      removedTile.addItem(ITEM_ID.WALL_REMOVED);
    }
    return false;
  }

  let addedTiles = new Array();

  for(let tile of additionTiles) {
    if(tile.addItem(ITEM_ID.WALL_ADDED)) {
      addedTiles.push(tile);
      continue;
    }

    // Restore the original layout if any destination refuses its wall
    for(let addedTile of addedTiles) {
      addedTile.removeItem(ITEM_ID.WALL_ADDED);
    }
    for(let removedTile of removedTiles) {
      removedTile.addItem(ITEM_ID.WALL_REMOVED);
    }
    return false;
  }

  item.transform(ITEM_ID.SWITCH_ON);
  return true;

}

function removeSewerGrateWhenClear(trigger) {

  /*
   * removeSewerGrateWhenClear
   * Lifts the sewer grate once the final player leaves the pressure tile, marking both in red
   */

  if(Array.from(trigger.getCreatures()).some(creature => creature instanceof Player)) {
    trigger.once("exit", removeSewerGrateWhenClear);
    return;
  }

  activeSewerGrateTriggers.delete(trigger);
  gameServer.world.getTileFromWorldPosition(SEWER_GRATE_POSITION).removeItem(ITEM_ID.SEWER_GRATE);

  gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.MAGIC_RED);
  gameServer.world.sendMagicEffect(SEWER_GRATE_POSITION, CONST.EFFECT.MAGIC.MAGIC_RED);

}

export function enterSewerGrateTrigger(trigger, creature) {

  /*
   * enterSewerGrateTrigger
   * Lays the sewer grate while a player stands on the pressure tile, marking both in green
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(SEWER_GRATE_POSITION);

  if(!tile.hasItem(ITEM_ID.SEWER_GRATE) && !tile.addItem(ITEM_ID.SEWER_GRATE)) {
    return false;
  }

  if(!activeSewerGrateTriggers.has(trigger)) {
    activeSewerGrateTriggers.add(trigger);
    trigger.once("exit", removeSewerGrateWhenClear);

    gameServer.world.sendMagicEffect(trigger.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);
    gameServer.world.sendMagicEffect(SEWER_GRATE_POSITION, CONST.EFFECT.MAGIC.MAGIC_GREEN);
  }

  return true;

}

export function use(player, item) {

  /*
   * use
   * Works the wall relocation lever and hands out the Mintwallin rewards and keys
   */

  const KEY_ACTION_ID = 3610;
  const MINTWALLIN_KEY_3620_ACTION_ID = 3620;
  const MINTWALLIN_KEY_3650_ACTION_ID = 3650;
  const MINTWALLIN_KEY_3667_ACTION_ID = 3667;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_WALL_RELOCATION_LEVER:
      return useWallRelocationLever(player, item);
    case UNIQUE_ID.THAIS_ANCIENT_TEMPLE_KEY_3610_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_ANCIENT_TEMPLE_KEY_3610_REWARD,
        { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_SMALL_SAPPHIRES_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_SMALL_SAPPHIRES_REWARD,
        { id: ITEM_ID.SMALL_SAPPHIRE, count: 4 }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_HALBERD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_HALBERD_REWARD,
        { id: ITEM_ID.HALBERD }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_DEVIL_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_DEVIL_HELMET_REWARD,
        { id: ITEM_ID.DEVIL_HELMET }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_KEY_3620:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_KEY_3620,
        { id: ITEM_ID.SILVER_KEY, actionId: MINTWALLIN_KEY_3620_ACTION_ID }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_KEY_3650:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_KEY_3650,
        { id: ITEM_ID.SILVER_KEY, actionId: MINTWALLIN_KEY_3650_ACTION_ID }
      );
    case UNIQUE_ID.THAIS_MINTWALLIN_KEY:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.THAIS_MINTWALLIN_KEY,
        { id: ITEM_ID.SILVER_KEY, actionId: MINTWALLIN_KEY_3667_ACTION_ID }
      );
    default:
      return false;
  }

}
