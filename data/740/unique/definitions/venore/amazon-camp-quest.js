import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  CRYSTAL_NECKLACE: 2125,
  WOLF_TOOTH_CHAIN: 2129,
  WHITE_PEARL: 2143,
  BLACK_PEARL: 2144,
  GOLD_COIN: 2148,
  DWARVEN_RING: 2213,
  SKULL_OF_RATHA: 2320
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the three amazon camp reward bags by which chest was opened
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.VENORE_AMAZON_CAMP_SKULL_OF_RATHA_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_AMAZON_CAMP_SKULL_OF_RATHA_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.WHITE_PEARL },
            { id: ITEM_ID.SKULL_OF_RATHA }
          ]
        }
      );
    case UNIQUE_ID.VENORE_AMAZON_CAMP_DWARVEN_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_AMAZON_CAMP_DWARVEN_RING_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.DWARVEN_RING },
            { id: ITEM_ID.WOLF_TOOTH_CHAIN }
          ]
        }
      );
    case UNIQUE_ID.VENORE_AMAZON_CAMP_CRYSTAL_NECKLACE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_AMAZON_CAMP_CRYSTAL_NECKLACE_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.BLACK_PEARL, count: 2 },
            { id: ITEM_ID.GOLD_COIN, count: 100 },
            { id: ITEM_ID.CRYSTAL_NECKLACE }
          ]
        }
      );
    default:
      return false;
  }

}
