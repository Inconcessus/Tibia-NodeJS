import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { UNIQUE_ID } from "../../identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  FLUID_CONTAINER: 2006,
  BOW: 2456,
  POISON_ARROW: 2545
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the dead human supply bag: a bow, poison arrows and two vials of fluid
   */

  if(item.getUniqueId() !== UNIQUE_ID.THAIS_DEAD_HUMAN_SUPPLIES_REWARD) {
    return false;
  }

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.THAIS_DEAD_HUMAN_SUPPLIES_REWARD,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.BOW },
        { id: ITEM_ID.POISON_ARROW, count: 5 },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: 7 },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: 10 }
      ]
    }
  );

}
