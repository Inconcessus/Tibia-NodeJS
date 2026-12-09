export const start = function(creature) {

  creature.sendCancelMessage("You are protected by a magical barrier.");

}

export const extend = function(creature, condition) {

  this.reset();

}

export const expire = function(creature) {

  creature.sendCancelMessage("The magical barrier surrounding you wanes.");

}

// Cancellation restores the same state as natural expiry
export const remove = expire;
