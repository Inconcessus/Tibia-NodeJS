import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  RED_BAG: 1993,
  LYRE: 2071,
  PLATINUM_COIN: 2152,
  TIME_RING: 2169,
  SPELLBOOK: 2175,
  GARLIC_NECKLACE: 2199
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands over the red bag once, then reports the chest empty ever after
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_PLAINS_OF_HAVOC_DRAGON_CAVE_CHEST,
    {
      id: ITEM_ID.RED_BAG,
      items: [
        { id: ITEM_ID.TIME_RING },
        { id: ITEM_ID.PLATINUM_COIN, count: 5 },
        { id: ITEM_ID.GARLIC_NECKLACE },
        { id: ITEM_ID.LYRE },
        { id: ITEM_ID.SPELLBOOK }
      ]
    }
  );

}
