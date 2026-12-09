import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Position } from "#core/position.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BARRIER: 1304,
  SWITCH_OFF: 1945,
  SWITCH_ON: 1946,
  BAG: 1987,
  CRYSTAL_RING: 2124,
  SMALL_DIAMOND: 2145,
  SMALL_SAPPHIRE: 2146,
  LIFE_RING: 2168,
  PLATINUM_AMULET: 2171,
  GUARDIAN_HALBERD: 2427,
  GOLDEN_ARMOR: 2466,
  DEMON_SHIELD: 2520
});

const BARRIER_POSITIONS = [
  new Position(33295, 31677, 0),
  new Position(33296, 31677, 0),
  new Position(33297, 31677, 0),
  new Position(33298, 31677, 0),
  new Position(33299, 31677, 0)
];

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the behemoth chest rewards, and works the lever that raises the barrier to the room
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_BEHEMOTH_DEMON_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_BEHEMOTH_DEMON_SHIELD_REWARD,
        { id: ITEM_ID.DEMON_SHIELD }
      );
    case UNIQUE_ID.EDRON_BEHEMOTH_GOLDEN_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_BEHEMOTH_GOLDEN_ARMOR_REWARD,
        { id: ITEM_ID.GOLDEN_ARMOR }
      );
    case UNIQUE_ID.EDRON_BEHEMOTH_GUARDIAN_HALBERD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_BEHEMOTH_GUARDIAN_HALBERD_REWARD,
        { id: ITEM_ID.GUARDIAN_HALBERD }
      );
    case UNIQUE_ID.EDRON_BEHEMOTH_AMULETS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_BEHEMOTH_AMULETS_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.PLATINUM_AMULET },
            { id: ITEM_ID.LIFE_RING },
            { id: ITEM_ID.CRYSTAL_RING },
            { id: ITEM_ID.SMALL_DIAMOND, count: 3 },
            { id: ITEM_ID.SMALL_SAPPHIRE, count: 4 }
          ]
        }
      );
    case UNIQUE_ID.EDRON_BEHEMOTH_LEVER:
      break;
    default:
      return false;
  }

  let tiles = BARRIER_POSITIONS.map(position => gameServer.world.getTileFromWorldPosition(position));

  if(item.getId() === ITEM_ID.SWITCH_OFF) {
    for(let tile of tiles) {
      if(!tile.hasItem(ITEM_ID.BARRIER)) {
        return false;
      }
    }

    for(let tile of tiles) {
      tile.removeItem(ITEM_ID.BARRIER);
    }

    item.transform(ITEM_ID.SWITCH_ON);
    return true;
  }

  if(item.getId() === ITEM_ID.SWITCH_ON) {
    for(let tile of tiles) {
      if(tile.hasItem(ITEM_ID.BARRIER)) {
        return false;
      }
    }

    for(let tile of tiles) {
      if(!tile.addItem(ITEM_ID.BARRIER)) {
        return false;
      }
    }

    item.transform(ITEM_ID.SWITCH_OFF);
    return true;
  }

  return false;

}
