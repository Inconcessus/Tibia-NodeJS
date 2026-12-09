import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({ BACKPACK: 1988, PRESENT: 1990 });

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_PRESENT_REWARD, { id: ITEM_ID.BACKPACK, items: [ { id: ITEM_ID.PRESENT } ] });

}
