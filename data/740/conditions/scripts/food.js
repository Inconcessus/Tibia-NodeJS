import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };

export const start = function(creature) {

  /*
   * start
   * Callback fired when the condition expires
   */

  creature.sendCancelMessage("You are sated.");

}

export const extend = function(creature, condition) {

  /*
   * extend
   * Callback fired when the condition is extended
   */

  // Add a number of ticks
  this.extendTicks(condition.getTicks());

}

export const tick = function(creature) {

  /*
   * tick
   * Callback fired when the condition ticks
   */

  let regeneration = creature.getRegeneration();
  let gain = CONFIG.WORLD.REGENERATION_AMOUNT;

  // Only players regenerate from eating
  if(regeneration === null) {
    return;
  }

  // The food still digests down inside a protection zone, but grants no regeneration there
  if(creature.hasCondition(CONST.CONDITION.PROTECTION_ZONE)) {
    return;
  }

  // One tick is one second: regenerate on the vocation's cadence for as long as the food lasts
  let remaining = this.getTicks();

  if(remaining % regeneration.health === 0 && !creature.isFullHealth()) {
    creature.increaseHealth(creature, gain);
    creature.speechHandler.emote(gain, CONST.COLOR.LIGHTGREEN);
  }

  if(remaining % regeneration.mana === 0 && !creature.isFullMana()) {
    creature.increaseMana(creature, gain);
    creature.speechHandler.emote(gain, CONST.COLOR.LIGHTBLUE);
  }

}

export const expire = function(creature) {

  /*
   * expire
   * Callback fired when the condition expires
   */

  creature.sendCancelMessage("You are hungry.");

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
