import CONST from "#const/constants.json" with { "type": "json" };
import { CreaturePropertyPacket } from "#network/protocol.js";

export const start = function(creature) {

  /*
   * start
   * Callback fired on condition start
   */

  creature.sendCancelMessage("You feel fast.");
  creature.removeCondition(CONST.CONDITION.PARALYZED);
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

}

export const extend = function(creature, condition) {

  /*
   * extend
   * Callback fired on condition is extended with a new condition
   */

  creature.removeCondition(CONST.CONDITION.PARALYZED);
  this.setProperties(condition.getProperties());

  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

  this.reset();

}

export const expire = function(creature) {

  /*
   * expire
   * Callback fired on condition expire
   */

  creature.sendCancelMessage("Your speed returns to normal.");
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
