import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({ BAG: 1987, CARLIN_SWORD: 2395, FISHING_ROD: 2580, POISON_ARROW: 2545, ARROW: 2544 });

export default function onUse(player, item) {

  switch(item.getUniqueId()) {
    case UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_CARLIN_SWORD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_MINOTAUR_HELL_CARLIN_SWORD_REWARD, { id: ITEM_ID.CARLIN_SWORD });
    case UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_FISHING_ROD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_MINOTAUR_HELL_FISHING_ROD_REWARD, { id: ITEM_ID.FISHING_ROD });
    case UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_AMMUNITION_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.ROOKGAARD_MINOTAUR_HELL_AMMUNITION_REWARD, { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.POISON_ARROW, count: 4 }, { id: ITEM_ID.ARROW, count: 12 } ] });
    default:
      return false;
  }

}
