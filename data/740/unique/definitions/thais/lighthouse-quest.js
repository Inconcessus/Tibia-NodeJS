import CONST from "#const/constants.json" with { "type": "json" };

import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  DIRT: 351,
  TRAPDOOR: 369,
  STONE_TILE: 424,
  STAIRS: 432,
  TELEPORTER: 1387,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BATTLE_HAMMER: 2417,
  DARK_SHIELD: 2521
});

const TRAPDOOR_POSITION = new Position(32225, 32276, 7);
const STAIR_POSITION = new Position(32225, 32282, 6);
const TELEPORTER_POSITION = new Position(32233, 32276, 6);
const TELEPORTER_DESTINATION = new Position(32225, 32275, 5);

const activeStairTriggers = new WeakSet();

function closeStairsWhenEmpty(trigger) {

  /*
   * closeStairsWhenEmpty
   * Seals the stairs back into stone once the final creature leaves the pressure tile
   */

  if(trigger.getCreatures().size > 0) {
    trigger.once("exit", closeStairsWhenEmpty);
    return;
  }

  activeStairTriggers.delete(trigger);

  let tile = gameServer.world.getTileFromWorldPosition(STAIR_POSITION);

  if(tile.getId() === ITEM_ID.STAIRS) {
    tile.replace(ITEM_ID.STONE_TILE);
  }

}

export function enterStairTrigger(trigger) {

  /*
   * enterStairTrigger
   * Opens the stairs while a creature stands on the pressure tile
   */

  let tile = gameServer.world.getTileFromWorldPosition(STAIR_POSITION);

  if(tile.getId() !== ITEM_ID.STAIRS) {
    tile.replace(ITEM_ID.STAIRS);
  }

  if(!activeStairTriggers.has(trigger)) {
    activeStairTriggers.add(trigger);
    trigger.once("exit", closeStairsWhenEmpty);
  }

  return true;

}

export function useTrapdoorLever(player, item) {

  /*
   * useTrapdoorLever
   * Opens the dirt floor into a trapdoor down to the lighthouse cellar
   */

  let tile = gameServer.world.getTileFromWorldPosition(TRAPDOOR_POSITION);

  if(tile.getId() !== ITEM_ID.DIRT) {
    return false;
  }

  tile.replace(ITEM_ID.TRAPDOOR);
  item.transform(ITEM_ID.SWITCH_ON);
  return true;

}

export function useTeleporterLever(player, item) {

  /*
   * useTeleporterLever
   * Raises and clears the teleporter up out of the cellar, by the switch's state
   */

  let tile = gameServer.world.getTileFromWorldPosition(TELEPORTER_POSITION);
  let teleporter = tile.getItem(ITEM_ID.TELEPORTER);

  if(item.getId() === ITEM_ID.SWITCH_OFF && teleporter === null) {
    teleporter = gameServer.database.createThing(ITEM_ID.TELEPORTER);
    teleporter.setDestination(TELEPORTER_DESTINATION);

    if(!tile.addThing(teleporter)) {
      teleporter.cleanup();
      return false;
    }

    gameServer.world.sendMagicEffect(TELEPORTER_POSITION, CONST.EFFECT.MAGIC.TELEPORT);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && teleporter !== null) {
    if(!tile.removeItem(ITEM_ID.TELEPORTER)) {
      return false;
    }

    gameServer.world.sendMagicEffect(TELEPORTER_POSITION, CONST.EFFECT.MAGIC.POFF);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}

export function use(player, item) {

  /*
   * use
   * Hands out the lighthouse rewards: the battle hammer and the dark shield
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_LIGHTHOUSE_BATTLE_HAMMER_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_LIGHTHOUSE_BATTLE_HAMMER_REWARD, { id: ITEM_ID.BATTLE_HAMMER });
    case UNIQUE_ID.THAIS_LIGHTHOUSE_DARK_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_LIGHTHOUSE_DARK_SHIELD_REWARD, { id: ITEM_ID.DARK_SHIELD });
    default:
      return false;
  }

}
