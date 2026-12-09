import { MISSION, POSTMAN } from "#data/player-storage/quests/postman.js";

export default function useWaldoCorpse(player, corpse) {

  /*
   * useWaldoCorpse
   * Waldo's remains give up his posthorn once, advancing the search when it is found
   */

  const POSTHORN = 2332;

  if(gameServer.world.questSystem.claimQuestReward(player, corpse, MISSION.WALDO_HORN, { id: POSTHORN })) {
    POSTMAN.completeMission(player, MISSION.WALDO_SEARCH);
  }

}
