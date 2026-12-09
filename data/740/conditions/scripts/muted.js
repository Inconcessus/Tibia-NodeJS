export const start = function(creature) {

  /*
   * start
   * Called when the condition is started
   */

  creature.sendCancelMessage(`You have been muted for ${this.getInterval() / 1000} seconds for sending messages too quickly.`);

}

export const expire = function(creature) {

  creature.sendCancelMessage("You are no longer muted.");

}

export const remove = expire;
