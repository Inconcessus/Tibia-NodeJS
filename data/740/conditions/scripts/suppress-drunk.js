export const start = function(creature) {

  creature.sendCancelMessage("The ring protects you.");

}

export const extend = function(creature, condition) {

  // Overwrite ticks
  this.setProperties(condition.getProperties());

}

export const remove = function(creature) {

  creature.sendCancelMessage("The power of the ring wanes.");

}
