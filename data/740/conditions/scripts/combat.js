export const start = function(creature) {

  /*
   * start
   * Called when the condition is started
   */

  creature.sendCancelMessage("You are in combat.");

}

export const extend = function(creature, condition) {

  // Extend the interval
  this.reset();

}

export const expire = function(creature) {

  creature.sendCancelMessage("You are no longer in combat.");

}

export const remove = expire;
