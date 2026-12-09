import { BANSHEE_QUEST } from "#data/player-storage/quests/banshee.js";

export const use = function(player) {
  return BANSHEE_QUEST.hasKiss(player);
}
