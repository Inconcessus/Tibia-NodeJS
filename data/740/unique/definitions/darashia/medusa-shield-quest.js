import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({ BAG: 1987, SKULL_STAFF: 2436, MEDUSA_SHIELD: 2536, BLUE_ROBE: 2656 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the medusa shield reward bag: the shield, a skull staff and a blue robe
   */

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.DARASHIA_MEDUSA_SHIELD_REWARD,
    { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.MEDUSA_SHIELD }, { id: ITEM_ID.SKULL_STAFF }, { id: ITEM_ID.BLUE_ROBE } ] }
  );

}
