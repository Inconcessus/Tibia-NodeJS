import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ CROWN_HELMET: 2491, NOBLE_ARMOR: 2486 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the noble armor rewards: the crown helmet and the noble armor
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_NOBLE_ARMOR_CROWN_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_NOBLE_ARMOR_CROWN_HELMET_REWARD, { id: ITEM_ID.CROWN_HELMET });
    case UNIQUE_ID.THAIS_NOBLE_ARMOR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_NOBLE_ARMOR_REWARD, { id: ITEM_ID.NOBLE_ARMOR });
    default:
      return false;
  }

}
