const PushHandler = function(player) {

  /*
   * Class PushHandler
   * Wrapper for the push handler for players
   */

  this.player = player;

}

PushHandler.prototype.push = function(creature, tile) {

  /*
   * PushHandler.push
   * Pushes a creature to another tile
   */

  // NPCs are never pushable and heavy monsters dig in: isPushable is the single source of truth
  if(!creature.isPushable()) {
    return this.player.sendCancelMessage("You cannot push this creature.");
  }

  // Cannot move there
  if(creature.isTileOccupied(tile)) {
    return this.player.sendCancelMessage("You cannot push this creature here.");
  }

  // Must be adjacent to tile
  if(!creature.isBesidesThing(tile)) {
    return;
  }

  // Set for next move
  creature.setPushDestination(tile);

}

export { PushHandler };
