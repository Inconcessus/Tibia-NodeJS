import CONST from "#const/constants.json" with { "type": "json" };
import { CreaturePropertyPacket } from "#network/protocol.js";

export const start = function(creature) {

  creature.removeCondition(CONST.CONDITION.HASTE);

  creature.sendCancelMessage("You are paralyzed.");
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

}

export const extend = function(creature, condition) {

  creature.removeCondition(CONST.CONDITION.HASTE);

  // A fresh cast overwrites the slow outright: its strength (may leave the victim slower or faster) and its duration
  this.setProperties(condition.getProperties());
  this.interval = condition.getInterval();
  this.reset();

  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

}

export const expire = function(creature) {

  creature.sendCancelMessage("Your speed returns to normal.");
  creature.informSpectators(new CreaturePropertyPacket(creature.getId(), CONST.PROPERTY.SPEED, creature.getSpeed()));

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
