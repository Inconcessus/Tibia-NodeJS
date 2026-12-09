import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  WOODEN_DOLL: 2108,
  WEDDING_RING: 2121,
  GOLD_COIN: 2148,
  BLANK_RUNE: 2260,
  LONGSWORD: 2397,
  MIRROR: 2560
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the troll longsword rewards: the treasure and supply bags and the longsword
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_TREASURE_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_TROLL_LONGSWORD_TREASURE_BAG_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.WOODEN_DOLL }, { id: ITEM_ID.MIRROR }, { id: ITEM_ID.WEDDING_RING } ] }
      );
    case UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_SUPPLY_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_TROLL_LONGSWORD_SUPPLY_BAG_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.BLANK_RUNE, count: 3 }, { id: ITEM_ID.GOLD_COIN, count: 76 } ] }
      );
    case UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.KAZORDOON_TROLL_LONGSWORD_REWARD,
        { id: ITEM_ID.LONGSWORD }
      );
    default:
      return false;
  }

}
