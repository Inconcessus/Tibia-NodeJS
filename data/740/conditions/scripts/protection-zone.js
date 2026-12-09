export const remove = function(creature) {

  creature.sendCancelMessage("You leave the protection zone.");

}

export const start = function(creature) {

  creature.sendCancelMessage("You enter a protection zone.");

}
