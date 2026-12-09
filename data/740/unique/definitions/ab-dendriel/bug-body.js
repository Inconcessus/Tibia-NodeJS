import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

export default function onUse(player, item) {

  /*
   * onUse
   * A safety net: a body still lying in a corpse behind a quest door hands out a bug-report note
   */

  const BOOK_ID = 1972;
  const BOOK_CONTENT = "If you found this in a corpse behind a questdoor, its a bug. Please report it.";

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.AB_DENDRIEL_BUG_BODY,
    { id: BOOK_ID, content: BOOK_CONTENT }
  );

}
