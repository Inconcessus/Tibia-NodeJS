import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  LIFE_RING: 2168,
  DRAGON_NECKLACE: 2201
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the life ring reward bag: a dragon necklace and a life ring
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_LIFE_RING_QUEST,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.DRAGON_NECKLACE },
        { id: ITEM_ID.LIFE_RING }
      ]
    }
  );

}
