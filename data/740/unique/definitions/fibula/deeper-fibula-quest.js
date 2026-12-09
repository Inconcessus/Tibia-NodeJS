import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  GOLDEN_KEY: 2091,
  ELVEN_AMULET: 2198,
  DWARVEN_RING: 2213,
  KNIGHT_AXE: 2430,
  WARRIOR_HELMET: 2475,
  TOWER_SHIELD: 2528
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the deeper Fibula rewards: the ring, amulet, axe, shield, helmet and the golden key
   */

  const KEY_ACTION_ID = 3980;

  switch(item.getUniqueId()) {
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_DWARVEN_RING_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_DWARVEN_RING_REWARD, { id: ITEM_ID.DWARVEN_RING });
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_ELVEN_AMULET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_ELVEN_AMULET_REWARD, { id: ITEM_ID.ELVEN_AMULET });
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_KNIGHT_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_KNIGHT_AXE_REWARD, { id: ITEM_ID.KNIGHT_AXE });
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_TOWER_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_TOWER_SHIELD_REWARD, { id: ITEM_ID.TOWER_SHIELD });
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_WARRIOR_HELMET_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_WARRIOR_HELMET_REWARD, { id: ITEM_ID.WARRIOR_HELMET });
    case UNIQUE_ID.THAIS_DEEPER_FIBULA_KEY_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.THAIS_DEEPER_FIBULA_KEY_REWARD, { id: ITEM_ID.GOLDEN_KEY, actionId: KEY_ACTION_ID });
    default:
      return false;
  }

}
