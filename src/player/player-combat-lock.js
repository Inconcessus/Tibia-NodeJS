import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { Condition } from "../combat/condition.js";

const CombatLock = function(player) {

  /*
   * Class CombatLock
   * Wrapper for the player combat lock so they cannot log out when they are in combat
   */

  // Owner of the lock
  this.player = player;

}

CombatLock.prototype.getRemainingFrames = function() {

  /*
   * CombatLock.getRemainingFrames
   * Returns the remaining duration in frames
   */

  if(!this.player.hasCondition(CONST.CONDITION.COMBAT)) {
    return 0;
  }

  return this.player.conditionHandler.getRemainingFrames(CONST.CONDITION.COMBAT);

}

CombatLock.prototype.deactivate = function() {

  /*
   * CombatLock.deactivate
   * Forcefully deactivates the combat lock
   */

  return this.player.removeCondition(CONST.CONDITION.COMBAT);

}

CombatLock.prototype.activate = function() {

  /*
   * CombatLock.activate
   * Triggers or extends the combat lock
   */

  let condition = new Condition(
    CONST.CONDITION.COMBAT,
    1,
    1E3 * CONFIG.WORLD.COMBAT_LOCK_SECONDS
  );

  // Combat is a condition
  this.player.addCondition(condition);

}

export { CombatLock };
