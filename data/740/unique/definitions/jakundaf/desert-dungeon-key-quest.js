import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";

const SILVER_KEY_ID = 2088;
const KEY_ACTION_ID = 4009;

export default function onUse(player, item) {

  return gameServer.world.questSystem.claimQuestReward(
    player,
    item,
    PLAYER_STORAGE.JAKUNDAF_DESERT_DUNGEON_KEY_4009,
    { id: SILVER_KEY_ID, actionId: KEY_ACTION_ID }
  );

}
