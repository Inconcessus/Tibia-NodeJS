import { REWARD as BANSHEE_REWARD } from "#data/player-storage/quests/banshee.js";
import { FUGIO_DIARY, ITEM as ISLE_OF_KINGS_ITEM, REWARD as ISLE_OF_KINGS_REWARD } from "#data/player-storage/quests/isle-of-kings.js";
import { UNIQUE_ID } from "#data/unique/identifiers.js";

const ITEM_ID = Object.freeze({
  BACKPACK: 1988,
  TORN_BOOK: 2236,
  DIRTY_CAPE: 2237,
  WORN_LEATHER_BOOTS: 2238,
  PLATINUM_COIN: 2152,
  STEALTH_RING: 2165,
  STONE_SKIN_AMULET: 2197,
  BOOTS_OF_HASTE: 2195,
  GIANT_SWORD: 2393,
  TOWER_SHIELD: 2528
});

function claimFugioCorpse(player, item) {

  /*
   * claimFugioCorpse
   * Hands over Fugio's backpack of diary, book, cape and boots as the Isle of Kings reward
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    ISLE_OF_KINGS_REWARD.FUGIO_CORPSE,
    {
      id: ITEM_ID.BACKPACK,
      items: [
        { id: ISLE_OF_KINGS_ITEM.FUGIO_DIARY, content: FUGIO_DIARY },
        { id: ITEM_ID.TORN_BOOK },
        { id: ITEM_ID.DIRTY_CAPE },
        { id: ITEM_ID.WORN_LEATHER_BOOTS }
      ]
    }
  );

}

export function use(player, item) {

  /*
   * use
   * Routes each banshee reward chest to the item it hands out
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.CARLIN_BANSHEE_STONE_SKIN_AMULETS_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.STONE_SKIN_AMULETS, { id: ITEM_ID.STONE_SKIN_AMULET, count: 5 });
    case UNIQUE_ID.CARLIN_BANSHEE_TOWER_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.TOWER_SHIELD, { id: ITEM_ID.TOWER_SHIELD });
    case UNIQUE_ID.CARLIN_BANSHEE_GIANT_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.GIANT_SWORD, { id: ITEM_ID.GIANT_SWORD });
    case UNIQUE_ID.CARLIN_BANSHEE_STEALTH_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.STEALTH_RING, { id: ITEM_ID.STEALTH_RING });
    case UNIQUE_ID.CARLIN_BANSHEE_PLATINUM_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.PLATINUM, { id: ITEM_ID.PLATINUM_COIN, count: 100 });
    case UNIQUE_ID.CARLIN_BANSHEE_BOOTS_OF_HASTE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, BANSHEE_REWARD.BOOTS_OF_HASTE, { id: ITEM_ID.BOOTS_OF_HASTE });
    case UNIQUE_ID.CARLIN_BANSHEE_FUGIO_CORPSE_REWARD:
      return claimFugioCorpse(player, item);
    default:
      return false;
  }

}
