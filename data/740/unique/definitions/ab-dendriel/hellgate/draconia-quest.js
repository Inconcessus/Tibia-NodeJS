import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../../identifiers.js";

const ITEM_ID = Object.freeze({
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BAG: 1987,
  SILVER_KEY: 2088,
  STONE_SKIN_AMULET: 2197,
  ENERGY_RING: 2167,
  SERPENT_SWORD: 2409,
  ICE_RAPIER: 2396,
  WALL: 1037,
  STONE: 1285
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Draconia weapon and jewelry bags and the silver key, and works the two barrier levers
   */

  const KEY_ACTION_ID = 3008;
  const WALL_POSITION = new Position(32792, 31581, 8);
  const STONE_POSITION = new Position(32790, 31594, 8);

  switch(item.getUniqueId()) {
    case UNIQUE_ID.AB_DENDRIEL_DRACONIA_WEAPON_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_DRACONIA_WEAPON_BAG_REWARD, { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.ICE_RAPIER }, { id: ITEM_ID.SERPENT_SWORD } ] });
    case UNIQUE_ID.AB_DENDRIEL_DRACONIA_JEWELRY_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_DRACONIA_JEWELRY_BAG_REWARD, { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.STONE_SKIN_AMULET }, { id: ITEM_ID.ENERGY_RING } ] });
    case UNIQUE_ID.AB_DENDRIEL_DRACONIA_KEY_3008_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_DRACONIA_KEY_3008_REWARD, { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID });
  }

  let barrierId;
  let barrierPosition;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.AB_DENDRIEL_DRACONIA_WALL_LEVER:
      barrierId = ITEM_ID.WALL;
      barrierPosition = WALL_POSITION;
      break;
    case UNIQUE_ID.AB_DENDRIEL_DRACONIA_STONE_LEVER:
      barrierId = ITEM_ID.STONE;
      barrierPosition = STONE_POSITION;
      break;
    default:
      return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(barrierPosition);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(barrierId)) {
    tile.removeItem(barrierId);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(barrierId)) {
    tile.addItem(barrierId);
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
