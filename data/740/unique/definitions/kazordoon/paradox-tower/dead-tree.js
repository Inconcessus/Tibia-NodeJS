import { REWARD } from "#data/player-storage/quests/kazordoon-paradox.js";

const ITEM_ID = Object.freeze({ COPPER_KEY: 2089 });

export function use(player, item) {

  /*
   * use
   * The dead tree hides the copper key to the tower's doors, found on the way up rather than in the
   * treasure room so it costs nobody a share of the treasure
   */

  const KEY_ACTION_ID = 3899;

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    REWARD.KEY,
    { id: ITEM_ID.COPPER_KEY, actionId: KEY_ACTION_ID }
  );

}
