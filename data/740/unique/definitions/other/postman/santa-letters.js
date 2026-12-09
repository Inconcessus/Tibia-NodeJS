import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

// The letterbag Kevin has the applicant carry to Santa on Vega
const LETTERBAG = 2330;

export default function useSantaLettersChest(player, chest) {

  /*
   * useSantaLettersChest
   * Holds Santa's letterbag for whoever Kevin sent, and hands it over once
   */

  return gameServer.world.questSystem.claimQuestReward(player, chest, PLAYER_STORAGE.POSTMAN_SANTA_LETTERS_TAKEN, { id: LETTERBAG });

}

export function deliverSantaLetters(player, mailbox, source) {

  /*
   * deliverSantaLetters
   * Santa's mailbox on Vega swallows the letterbag used on it and ends the errand
   */

  if(source.getId() !== LETTERBAG) {
    return;
  }

  if(POSTMAN.getMission(player, MISSION.SANTA_LETTERS) !== STAGE.STARTED) {
    return;
  }

  source.consume(1);
  POSTMAN.completeMission(player, MISSION.SANTA_LETTERS);
  gameServer.world.sendMagicEffect(mailbox.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

}
