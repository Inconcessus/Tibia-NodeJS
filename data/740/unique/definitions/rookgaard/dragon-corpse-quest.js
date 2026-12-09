import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({ BAG: 1987, LEGION_HELMET: 2480, COPPER_SHIELD: 2530 });

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_DRAGON_CORPSE_REWARD, { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.COPPER_SHIELD }, { id: ITEM_ID.LEGION_HELMET } ] });

}
