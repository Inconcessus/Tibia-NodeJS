import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ WAR_HAMMER: 2391, DWARVEN_AXE: 2435 });

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the circle room rewards: the war hammer and the dwarven axe
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.KAZORDOON_CIRCLE_ROOM_WAR_HAMMER_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_CIRCLE_ROOM_WAR_HAMMER_REWARD, { id: ITEM_ID.WAR_HAMMER });
    case UNIQUE_ID.KAZORDOON_CIRCLE_ROOM_DWARVEN_AXE_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.KAZORDOON_CIRCLE_ROOM_DWARVEN_AXE_REWARD, { id: ITEM_ID.DWARVEN_AXE });
    default:
      return false;
  }

}
