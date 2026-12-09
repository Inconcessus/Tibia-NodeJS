import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../../identifiers.js";

const ITEM_ID = Object.freeze({
  HELMET_ORNAMENT: 2335,
  GEM_HOLDER: 2336,
  RIGHT_HORN: 2337,
  LEFT_HORN: 2338,
  DAMAGED_HELMET: 2339,
  HELMET_PIECE: 2340,
  HELMET_ADORNMENT: 2341
});

export { ITEM_ID };

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out each of the seven helmet-of-the-ancients pieces by which sarcophagus was opened
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_RIGHT_HORN_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_RIGHT_HORN_REWARD, { id: ITEM_ID.RIGHT_HORN });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_LEFT_HORN_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_LEFT_HORN_REWARD, { id: ITEM_ID.LEFT_HORN });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ORNAMENT_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ORNAMENT_REWARD, { id: ITEM_ID.HELMET_ORNAMENT });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_GEM_HOLDER_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_GEM_HOLDER_REWARD, { id: ITEM_ID.GEM_HOLDER });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_DAMAGED_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_DAMAGED_HELMET_REWARD, { id: ITEM_ID.DAMAGED_HELMET });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_PIECE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_PIECE_REWARD, { id: ITEM_ID.HELMET_PIECE });
    case UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ADORNMENT_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ADORNMENT_REWARD, { id: ITEM_ID.HELMET_ADORNMENT });
    default:
      return false;
  }

}
