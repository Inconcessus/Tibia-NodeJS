import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BACKPACK: 1988,
  FLUID_CONTAINER: 2006,
  SMALL_SAPPHIRE: 2146,
  TIME_RING: 2169,
  CRYSTAL_BALL: 2192,
  ELVEN_AMULET: 2198,
  BOW: 2456,
  POISON_ARROW: 2545,
  BURST_ARROW: 2546
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Shadowthorne rewards: the time ring set and the two Shadowthorne backpacks
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.VENORE_TIME_RING_CRYSTAL_BALL_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_TIME_RING_CRYSTAL_BALL_REWARD,
        { id: ITEM_ID.CRYSTAL_BALL }
      );
    case UNIQUE_ID.VENORE_TIME_RING_ELVEN_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_TIME_RING_ELVEN_AMULET_REWARD,
        { id: ITEM_ID.ELVEN_AMULET }
      );
    case UNIQUE_ID.VENORE_TIME_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_TIME_RING_REWARD,
        { id: ITEM_ID.TIME_RING }
      );
    case UNIQUE_ID.VENORE_SHADOWTHORNE_BOW_BACKPACK_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_SHADOWTHORNE_BOW_BACKPACK_REWARD,
        {
          id: ITEM_ID.BACKPACK,
          items: [
            { id: ITEM_ID.BOW },
            { id: ITEM_ID.SMALL_SAPPHIRE, count: 2 }
          ]
        }
      );
    case UNIQUE_ID.VENORE_SHADOWTHORNE_AMMUNITION_BACKPACK_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.VENORE_SHADOWTHORNE_AMMUNITION_BACKPACK_REWARD,
        {
          id: ITEM_ID.BACKPACK,
          items: [
            { id: ITEM_ID.POISON_ARROW, count: 60 },
            { id: ITEM_ID.BURST_ARROW, count: 30 },
            { id: ITEM_ID.FLUID_CONTAINER, fluidType: 10 },
            { id: ITEM_ID.FLUID_CONTAINER, fluidType: 7 }
          ]
        }
      );
    default:
      return false;
  }

}
