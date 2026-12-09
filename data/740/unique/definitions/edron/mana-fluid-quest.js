import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  GREEN_BAG: 1991,
  FLUID_CONTAINER: 2006
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the green bag of five vials of mana fluid
   */

  const MANA_FLUID = 7;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.EDRON_MANA_FLUID_QUEST,
    {
      id: ITEM_ID.GREEN_BAG,
      items: [
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: MANA_FLUID },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: MANA_FLUID },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: MANA_FLUID },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: MANA_FLUID },
        { id: ITEM_ID.FLUID_CONTAINER, fluidType: MANA_FLUID }
      ]
    }
  );

}
