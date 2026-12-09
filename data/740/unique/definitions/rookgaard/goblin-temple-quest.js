import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  SMALL_STONE: 1294,
  BAG: 1987,
  FLUID_CONTAINER: 2006,
  SNOWBALL: 2111,
  GOLD_COIN: 2148,
  PAN: 2563,
  SANDALS: 2642
});

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ROOKGAARD_GOBLIN_TEMPLE_SNOWBALL_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.ROOKGAARD_GOBLIN_TEMPLE_SNOWBALL_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.SMALL_STONE, count: 5 },
            { id: ITEM_ID.GOLD_COIN, count: 50 },
            { id: ITEM_ID.SANDALS }
          ]
        }
      );
    case UNIQUE_ID.ROOKGAARD_GOBLIN_TEMPLE_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.ROOKGAARD_GOBLIN_TEMPLE_BAG_REWARD,
        {
          id: ITEM_ID.BAG,
          items: [
            { id: ITEM_ID.PAN },
            { id: ITEM_ID.SNOWBALL, count: 4 },
            { id: ITEM_ID.FLUID_CONTAINER, count: 6 }
          ]
        }
      );
    default:
      return false;
  }

}
