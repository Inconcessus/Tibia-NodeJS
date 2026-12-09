import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ FIRE_SWORD: 2392, KNIGHT_AXE: 2430, KNIGHT_ARMOR: 2476 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the orc fortress rewards: the fire sword, the knight axe and the knight armor
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_FIRE_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_ORC_FORTRESS_FIRE_SWORD_REWARD, { id: ITEM_ID.FIRE_SWORD });
    case UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_ARMOR_REWARD, { id: ITEM_ID.KNIGHT_ARMOR });
    case UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_AXE_REWARD, { id: ITEM_ID.KNIGHT_AXE });
    default:
      return false;
  }

}
