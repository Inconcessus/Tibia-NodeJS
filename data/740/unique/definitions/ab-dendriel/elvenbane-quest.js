import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  FLUID_CONTAINER: 2006,
  GOLD_COIN: 2148,
  SMALL_DIAMOND: 2145,
  SPELLBOOK: 2175,
  BLANK_RUNE: 2260,
  MORNING_STAR: 2394,
  DWARVEN_SHIELD: 2525
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the four Elvenbane rewards: the treasure and supply bags, the shield and the star
   */

  switch(item.getUniqueId()) {
    case UNIQUE_ID.AB_DENDRIEL_ELVENBANE_TREASURE_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.AB_DENDRIEL_ELVENBANE_TREASURE_BAG_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.SPELLBOOK }, { id: ITEM_ID.SMALL_DIAMOND, count: 2 }, { id: ITEM_ID.GOLD_COIN, count: 100 } ] }
      );
    case UNIQUE_ID.AB_DENDRIEL_ELVENBANE_SUPPLY_BAG_REWARD:
      return gameServer.world.questSystem.claimQuestReward(
        player,
        item,
        PLAYER_STORAGE.AB_DENDRIEL_ELVENBANE_SUPPLY_BAG_REWARD,
        { id: ITEM_ID.BAG, items: [ { id: ITEM_ID.FLUID_CONTAINER, fluidType: 7 }, { id: ITEM_ID.BLANK_RUNE } ] }
      );
    case UNIQUE_ID.AB_DENDRIEL_ELVENBANE_DWARVEN_SHIELD_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_ELVENBANE_DWARVEN_SHIELD_REWARD, { id: ITEM_ID.DWARVEN_SHIELD });
    case UNIQUE_ID.AB_DENDRIEL_ELVENBANE_MORNING_STAR_REWARD:
      return gameServer.world.questSystem.claimQuestReward(player, item, PLAYER_STORAGE.AB_DENDRIEL_ELVENBANE_MORNING_STAR_REWARD, { id: ITEM_ID.MORNING_STAR });
    default:
      return false;
  }

}
