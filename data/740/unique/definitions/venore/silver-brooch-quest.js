import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  SILVER_BROOCH: 2134,
  SMALL_DIAMOND: 2145,
  SMALL_RUBY: 2147
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the silver brooch reward bag: the brooch, two rubies and three diamonds
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.VENORE_SILVER_BROOCH_QUEST,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.SILVER_BROOCH },
        { id: ITEM_ID.SMALL_RUBY, count: 2 },
        { id: ITEM_ID.SMALL_DIAMOND, count: 3 }
      ]
    }
  );

}
