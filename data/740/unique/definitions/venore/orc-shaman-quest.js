import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BACKPACK: 1988,
  MAGIC_LIGHT_WAND: 2162,
  AXE_RING: 2208,
  BLANK_RUNE: 2260
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the orc shaman backpack: a magic light wand, a blank rune and an axe ring
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.VENORE_ORC_SHAMAN_REWARD,
    {
      id: ITEM_ID.BACKPACK,
      items: [
        { id: ITEM_ID.MAGIC_LIGHT_WAND },
        { id: ITEM_ID.BLANK_RUNE },
        { id: ITEM_ID.AXE_RING }
      ]
    }
  );

}
