import CONST from "#const/constants.json" with { "type": "json" };
export const start = function(creature) {

  creature.sendCancelMessage("You are feeling drunk!");

}

export const extend = function(creature, condition) {

  // A new dose refreshes the drunkenness when it outlasts what remains; only drinking stacks
  this.setTicks(Math.max(this.getTicks(), condition.getTicks()));

}

export const expire = function(creature) {

  creature.sendCancelMessage("You feel sober again!");

}

export const tick = function(creature) {

  if(creature.hasCondition(CONST.CONDITION.SUPPRESS_DRUNK)) {
    return;
  }

  creature.speechHandler.emote("Hicks!", CONST.COLOR.ORANGE);

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
