import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  BLANK_RUNE: 2260
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the Edron orc shaman bag of three blank runes
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.EDRON_ORC_SHAMAN_QUEST,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.BLANK_RUNE },
        { id: ITEM_ID.BLANK_RUNE },
        { id: ITEM_ID.BLANK_RUNE }
      ]
    }
  );

}
