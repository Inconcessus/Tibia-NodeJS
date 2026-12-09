import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  WEDDING_RING: 2121,
  RED_GEM: 2156,
  CLUB_RING: 2209,
  SWORD_RING: 2207,
  TIME_RING: 2169,
  DRAGON_NECKLACE: 2201,
  ULTIMATE_HEALING_RUNE: 2273
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out each hero cave chest's reward by which chest was opened
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.EDRON_HERO_CAVE_CLUB_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_CLUB_RING_REWARD,
        { id: ITEM_ID.CLUB_RING }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_RED_GEM_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_RED_GEM_REWARD,
        { id: ITEM_ID.RED_GEM }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_SWORD_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_SWORD_RING_REWARD,
        { id: ITEM_ID.SWORD_RING }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_TIME_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_TIME_RING_REWARD,
        { id: ITEM_ID.TIME_RING }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_ULTIMATE_HEALING_RUNE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_ULTIMATE_HEALING_RUNE_REWARD,
        { id: ITEM_ID.ULTIMATE_HEALING_RUNE, charges: 3 }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_WEDDING_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_WEDDING_RING_REWARD,
        { id: ITEM_ID.WEDDING_RING }
      );
    case UNIQUE_ID.EDRON_HERO_CAVE_DRAGON_NECKLACE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.EDRON_HERO_CAVE_DRAGON_NECKLACE_REWARD,
        { id: ITEM_ID.DRAGON_NECKLACE }
      );
    default:
      return false;
  }

}
