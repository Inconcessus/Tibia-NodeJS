import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  BAG: 1987,
  PANPIPES: 2074,
  SMALL_AMETHYST: 2150,
  POWER_RING: 2166
});

const SMALL_AMETHYSTS = 2;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_DESERT_QUEST_PANPIPE,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.PANPIPES },
        { id: ITEM_ID.SMALL_AMETHYST, count: SMALL_AMETHYSTS },
        { id: ITEM_ID.POWER_RING }
      ]
    }
  );

}
