import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ OBSIDIAN_LANCE: 2425, DWARVEN_AXE: 2435, GRIFFIN_SHIELD: 2533 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the griffin shield rewards: the obsidian lance, the shield and the dwarven axe
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_OBSIDIAN_LANCE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.CARLIN_GRIFFIN_SHIELD_OBSIDIAN_LANCE_REWARD, { id: ITEM_ID.OBSIDIAN_LANCE });
    case UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.CARLIN_GRIFFIN_SHIELD_REWARD, { id: ITEM_ID.GRIFFIN_SHIELD });
    case UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_DWARVEN_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.CARLIN_GRIFFIN_SHIELD_DWARVEN_AXE_REWARD, { id: ITEM_ID.DWARVEN_AXE });
    default:
      return false;
  }

}
