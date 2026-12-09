import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const ITEM_ID = Object.freeze({
  SCROLL: 1949,
  BAG: 1987,
  SILVER_KEY: 2088
});

export default function onUse(player, item) {

  /*
   * onUse
   * Hands out the White Raven key bag: the caretaker's warning scroll and the stolen silver key
   */

  const KEY_ACTION_ID = 3350;
  const SCROLL_CONTENT = "I have to hide that key better. One of that greedy adventurers that came here seemingly out of nowhere and refused to tell me how he got here stole it and disturbed the contemplation of the brothers upstairs. Gladly they could defeat him. When will those people learn some respect. How could they think there would anything valuable? The next intruders will pay a bitter price for such an act of evil!";

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.CARLIN_WHITE_RAVEN_KEY_BAG_REWARD,
    {
      id: ITEM_ID.BAG,
      items: [
        { id: ITEM_ID.SCROLL, content: SCROLL_CONTENT },
        { id: ITEM_ID.SILVER_KEY, actionId: KEY_ACTION_ID }
      ]
    }
  );

}
