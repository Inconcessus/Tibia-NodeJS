import CONST from "#const/constants.json" with { "type": "json" };
import { MISSION, POSTMAN, STAGE } from "#data/player-storage/quests/postman.js";

export function fixFoldaMailbox(player, mailbox, source) {

  /*
   * fixFoldaMailbox
   * A crowbar pries the jammed flap loose for whoever Kevin sent to fix it, and nothing else does
   */

  const CROWBAR = 2416;

  if(source.getId() !== CROWBAR) {
    return;
  }

  if(POSTMAN.getMission(player, MISSION.FOLDA_MAILBOX) !== STAGE.STARTED) {
    return;
  }

  POSTMAN.completeMission(player, MISSION.FOLDA_MAILBOX);
  gameServer.world.sendMagicEffect(mailbox.getPosition(), CONST.EFFECT.MAGIC.MAGIC_GREEN);

}

export function useFoldaMailbox(player, mailbox) {

  /*
   * useFoldaMailbox
   * The mailbox stays jammed until the crowbar has freed it, after which it posts mail as any other
   */

  if(POSTMAN.getMission(player, MISSION.FOLDA_MAILBOX) !== STAGE.COMPLETE) {
    return;
  }

  player.containerManager.toggleMailbox(mailbox);

}
