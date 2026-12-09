import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BARRIER: 1285,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BAG: 1987,
  WHITE_PEARL: 2143,
  GOLD_COIN: 2148,
  SCIMITAR: 2419,
  BARBARIAN_AXE: 2429,
  DARK_ARMOR: 2489
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the orc cave chest rewards, and works the lever that raises the barbarian axe barrier
   */

  const BARRIER_POSITION = new Position(33171, 31897, 7);

  if(item.getUniqueId() === UNIQUE_ID.EDRON_BARBARIAN_AXE_REWARD) {
    return gameServer.world.questSystem.claimQuestReward(
      player,
      item,
      PLAYER_STORAGE.EDRON_BARBARIAN_AXE_REWARD,
      { id: ITEM_ID.BARBARIAN_AXE }
    );
  }

  if(item.getUniqueId() === UNIQUE_ID.EDRON_ORC_CAVE_SCIMITAR_REWARD) {
    return gameServer.world.questSystem.claimQuestReward(
      player,
      item,
      PLAYER_STORAGE.EDRON_ORC_CAVE_SCIMITAR_REWARD,
      { id: ITEM_ID.SCIMITAR }
    );
  }

  if(item.getUniqueId() === UNIQUE_ID.EDRON_ORC_CAVE_DARK_ARMOR_REWARD) {
    return gameServer.world.questSystem.claimQuestReward(
      player,
      item,
      PLAYER_STORAGE.EDRON_ORC_CAVE_DARK_ARMOR_REWARD,
      { id: ITEM_ID.DARK_ARMOR }
    );
  }

  if(item.getUniqueId() === UNIQUE_ID.EDRON_ORC_CAVE_PEARLS_GOLD_REWARD) {
    return gameServer.world.questSystem.claimQuestReward(
      player,
      item,
      PLAYER_STORAGE.EDRON_ORC_CAVE_PEARLS_GOLD_REWARD,
      {
        id: ITEM_ID.BAG,
        items: [
          { id: ITEM_ID.WHITE_PEARL, count: 3 },
          { id: ITEM_ID.GOLD_COIN, count: 175 }
        ]
      }
    );
  }

  if(item.getUniqueId() !== UNIQUE_ID.EDRON_BARBARIAN_AXE_LEVER) {
    return false;
  }

  let tile = gameServer.world.getTileFromWorldPosition(BARRIER_POSITION);

  if(item.getId() === ITEM_ID.SWITCH_OFF && tile.hasItem(ITEM_ID.BARRIER)) {
    tile.removeItem(ITEM_ID.BARRIER);
    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON && !tile.hasItem(ITEM_ID.BARRIER)) {
    if(!tile.addItem(ITEM_ID.BARRIER)) {
      return false;
    }
    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
