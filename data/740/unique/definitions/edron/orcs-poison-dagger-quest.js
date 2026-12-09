import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BACKPACK: 1988,
  POISON_ARROW: 2545,
  POISON_DAGGER: 2411
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the orcs' backpack of poison arrows and two poison daggers
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.EDRON_ORCS_POISON_DAGGER_REWARD,
    {
      id: ITEM_ID.BACKPACK,
      items: [
        { id: ITEM_ID.POISON_ARROW, count: 30 },
        { id: ITEM_ID.POISON_DAGGER },
        { id: ITEM_ID.POISON_DAGGER }
      ]
    }
  );

}
